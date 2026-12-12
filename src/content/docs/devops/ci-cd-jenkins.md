---
title: CI/CD with Jenkins
description: Continuous integration, delivery and deployment explained, installing Jenkins on RHEL, writing a Jenkinsfile, credentials, artifacts and deployment strategies, with afrokernel.com's real pipeline as the example.
sidebar:
  order: 3
---

## CI, continuous delivery, continuous deployment

| Term | Meaning |
|---|---|
| **Continuous Integration (CI)** | Every change is automatically built and tested as soon as it is pushed |
| **Continuous Delivery** | Every passing change is packaged and **ready** to release, and a human clicks "deploy" |
| **Continuous Deployment** | Every passing change goes to production **automatically** |

```
git push → build → test → package (artifact) → deploy → verify
```

## Jenkins architecture

- The **controller** stores jobs, schedules builds and serves the web UI.
- **Agents** run the builds. For security and capacity, run builds on agents rather than on the controller.
- A **pipeline** is a build process written as code in a `Jenkinsfile`, stored in Git next to the application: *Pipeline as Code*.

## Install Jenkins on RHEL

Jenkins publishes its own repository. Its signing key is replaced every few years. The current key is `jenkins.io-2026.key`, so older guides with `jenkins.io-2023.key` no longer work for new releases.

```bash
sudo curl -o /etc/yum.repos.d/jenkins.repo https://pkg.jenkins.io/rpm-stable/jenkins.repo
sudo rpm --import https://pkg.jenkins.io/rpm-stable/jenkins.io-2026.key
sudo dnf install fontconfig java-21-openjdk
sudo dnf install jenkins
sudo systemctl daemon-reload
sudo systemctl enable --now jenkins
sudo firewall-cmd --permanent --add-port=8080/tcp && sudo firewall-cmd --reload
sudo cat /var/lib/jenkins/secrets/initialAdminPassword   # for the first login
```

Open `http://<server>:8080`, paste the password, install the suggested plugins, and create your admin user. Always check the [official Jenkins installation guide](https://www.jenkins.io/doc/book/installing/linux/) for the current repository and key.

## A first Jenkinsfile

```groovy
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '20'))
    }

    triggers {
        pollSCM('H/5 * * * *')        // check Git every ~5 minutes
    }

    stages {
        stage('Install') { steps { sh 'npm ci' } }
        stage('Test')    { steps { sh 'npm test' } }
        stage('Build')   { steps { sh 'npm run build' } }
        stage('Package') {
            steps {
                sh 'tar -czf app.tar.gz -C dist .'
                archiveArtifacts artifacts: 'app.tar.gz', fingerprint: true
            }
        }
    }

    post {
        success { echo 'Build OK' }
        failure { echo 'Build FAILED' }
    }
}
```

Create the job: **New Item → Pipeline → Pipeline script from SCM → Git**, enter the repository URL and branch, and set the script path to `Jenkinsfile`.

## Credentials and secrets

Never write passwords or keys in a Jenkinsfile. Store them in **Manage Jenkins → Credentials** and use them by ID:

```groovy
stage('Deploy') {
    steps {
        withCredentials([sshUserPrivateKey(credentialsId: 'deploy-key',
                                           keyFileVariable: 'KEY',
                                           usernameVariable: 'USER')]) {
            sh 'scp -i "$KEY" -o BatchMode=yes app.tar.gz "$USER"@web1:/opt/app/releases/'
        }
    }
}
```

Jenkins masks credential values in the build log. Do not `echo` them.

## Real example: afrokernel.com's pipeline

The site you are reading is deployed by a pipeline like this:

| Stage | What it does |
|---|---|
| Install | `npm ci`: exact dependency versions from the lock file |
| Build | `npm run build`: generates the static site |
| Check Build | Fails the build if key pages are missing |
| Package | Creates `site.tar.gz` and archives it in Jenkins |
| Deploy | Copies it to `/opt/afrokernel-docs/releases/build-N/` on the web server, unpacks it, then **atomically switches** a `current` link to the new release |
| Verify | Confirms the server answers on its local port and records the public status |
| Cleanup | Keeps the 5 newest releases and never deletes the live one |

The atomic switch is just two commands, run on the web server by a **dedicated deploy user**:

```bash
ln -sfn /opt/afrokernel-docs/releases/build-42 /opt/afrokernel-docs/current.new
mv -T /opt/afrokernel-docs/current.new /opt/afrokernel-docs/current
```

`mv -T` replaces the link in one step, so visitors never see a half-deployed site. **Rolling back** is the same operation pointed at the previous release.

The application pipeline also runs a **security gate**: a script that fails the build if any server function is missing its authentication check. A security bug like that cannot slip back in unnoticed. See [DevSecOps](/devops/devsecops/).

## Deployment strategies

| Strategy | How | Trade-off |
|---|---|---|
| **Recreate** | Stop old, start new | Simple; brief downtime |
| **Rolling** | Replace instances a few at a time | No downtime; old and new versions run side by side for a while |
| **Blue-green** | Run the new version (green) next to the old (blue), then switch traffic at once | Instant switch and instant rollback; needs double capacity |
| **Canary** | Send a small share of traffic to the new version first | Catches problems early; needs good monitoring |

afrokernel.com's release-folder switch is a small, single-server version of **blue-green**: the new release is fully ready before traffic moves to it.

## Pipeline troubleshooting

| Symptom | Check |
|---|---|
| Job never starts after a push | Trigger: `pollSCM` schedule, or the webhook delivery in GitHub |
| `Permission denied (publickey)` while deploying | The Jenkins user's key, the credential ID, `BatchMode=yes` |
| Works on my machine, fails in Jenkins | Tool versions on the agent (`node --version`), missing environment variables |
| Random failures | Two builds running at once: add `disableConcurrentBuilds()` |

Read the **Console Output** from the top down: the first error is usually the real one.

## Hands-on lab

Build a complete pipeline that:

1. Pulls code from Git.
2. Runs the tests.
3. Builds an artifact and archives it.
4. Deploys it to a Linux server into a new release folder over SSH, using a Jenkins credential.
5. Switches a `current` link atomically, and verifies the service with `curl`.
6. Rolls back by pointing `current` at the previous release.

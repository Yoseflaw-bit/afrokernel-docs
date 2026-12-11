pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '30'))
    }

    triggers {
        pollSCM('H/5 * * * *')      // build after every push
        cron('H 6,18 * * *')         // refresh news headlines twice a day
    }

    environment {
        DEPLOY_HOST = 'rhel10-lab01.ad.afrokernel.com'
        DEPLOY_USER = 'afrokernel-deploy'
        DEPLOY_KEY  = '/var/lib/jenkins/.ssh/afrokernel_deploy'
        BASE        = '/opt/afrokernel-docs'
        KEEP        = '5'
    }

    stages {
        stage('Install') {
            steps { sh 'npm ci' }
        }

        stage('Build') {
            steps { sh 'npm run build' }
        }

        stage('Check Build') {
            steps {
                sh '''
                    test -f dist/index.html
                    test -f dist/404.html
                    echo "Pages built: $(find dist -name index.html | wc -l)"
                '''
            }
        }

        stage('Package') {
            steps {
                sh 'tar -czf site.tar.gz -C dist .'
                archiveArtifacts artifacts: 'site.tar.gz', fingerprint: true
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    set -e
                    REL="build-${BUILD_NUMBER}"
                    SSH="ssh -o BatchMode=yes -i ${DEPLOY_KEY} ${DEPLOY_USER}@${DEPLOY_HOST}"

                    $SSH "mkdir -p ${BASE}/releases/${REL}"
                    scp -o BatchMode=yes -i "${DEPLOY_KEY}" site.tar.gz \
                        "${DEPLOY_USER}@${DEPLOY_HOST}:${BASE}/releases/${REL}/"

                    # extract, sanity-check, then switch "current" atomically
                    $SSH "set -e
                          cd ${BASE}/releases/${REL}
                          tar -xzf site.tar.gz && rm -f site.tar.gz
                          test -f index.html
                          ln -sfn ${BASE}/releases/${REL} ${BASE}/current.new
                          mv -T ${BASE}/current.new ${BASE}/current"
                    echo "Deployed ${REL}"
                '''
            }
        }

        stage('Verify') {
            steps {
                sh '''
                    SSH="ssh -o BatchMode=yes -i ${DEPLOY_KEY} ${DEPLOY_USER}@${DEPLOY_HOST}"
                    echo "Active release: $($SSH readlink -f ${BASE}/current)"
                    $SSH "curl -fsS -o /dev/null http://127.0.0.1:8088/" && echo "Local health: PASS"
                    CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 15 https://new.afrokernel.com/ || true); echo "Public check: HTTP ${CODE} (403 = Cloudflare bot protection, not a site failure)"
                '''
            }
        }

        stage('Cleanup Old Releases') {
            steps {
                sh '''
                    SSH="ssh -o BatchMode=yes -i ${DEPLOY_KEY} ${DEPLOY_USER}@${DEPLOY_HOST}"
                    $SSH "cd ${BASE}/releases
                          ACTIVE=\\$(readlink -f ${BASE}/current)
                          for d in \\$(ls -1dt build-* 2>/dev/null | tail -n +\\$((${KEEP}+1))); do
                              [ \\"${BASE}/releases/\\$d\\" = \\"\\$ACTIVE\\" ] || { rm -rf \\"\\$d\\"; echo removed \\$d; }
                          done"
                '''
            }
        }
    }

    post {
        success { echo 'AfroKernel Docs: SUCCESS' }
        failure { echo 'AfroKernel Docs: FAILED' }
    }
}

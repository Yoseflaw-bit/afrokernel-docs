---
title: HTTPS and TLS certificates
description: How HTTPS works, certificates and chains explained, self-signed and Let's Encrypt certificates on Apache, and how to inspect them.
sidebar:
  order: 2
---

**HTTPS** is HTTP inside an encrypted **TLS** connection. It protects visitors from eavesdropping and proves they reached the real site.

## How it works, simply

1. The browser connects to port **443** and says which site it wants.
2. The server shows its **certificate**: an ID card saying "I am example.com", signed by a **Certificate Authority (CA)**.
3. The browser checks the signature against CAs it already trusts.
4. Both sides agree on encryption keys, and everything after that is encrypted.

## Certificates and chains

```
Root CA (trusted, built into browsers and the OS)
  └── Intermediate CA (signed by the root)
        └── Your certificate: example.com (signed by the intermediate)
```

The server must send **its certificate plus the intermediate(s)**: the **chain**. A missing intermediate is a classic "works in my browser, fails with curl" problem.

| File | What it is | Keep secret? |
|---|---|---|
| `server.key` | Private key | **Yes**: mode `600`, never share or commit |
| `server.crt` | Your certificate | No |
| `chain.crt` / `fullchain.pem` | Intermediate certificate(s) | No |

## Enable HTTPS on Apache

```bash
sudo dnf install mod_ssl
sudo systemctl restart httpd
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --reload
```

`mod_ssl` creates a self-signed test certificate, so `https://` works straight away (with a browser warning).

## Create your own self-signed certificate (labs)

```bash
sudo openssl req -x509 -newkey rsa:2048 -nodes -days 365 \
  -keyout /etc/pki/tls/private/site1.key \
  -out /etc/pki/tls/certs/site1.crt \
  -subj "/CN=site1.lab.example.com" \
  -addext "subjectAltName=DNS:site1.lab.example.com"
sudo chmod 600 /etc/pki/tls/private/site1.key
```

```apache
# /etc/httpd/conf.d/site1-ssl.conf
<VirtualHost *:443>
    ServerName site1.lab.example.com
    DocumentRoot /var/www/site1
    SSLEngine on
    SSLCertificateFile    /etc/pki/tls/certs/site1.crt
    SSLCertificateKeyFile /etc/pki/tls/private/site1.key
</VirtualHost>

# send all plain HTTP visitors to HTTPS
<VirtualHost *:80>
    ServerName site1.lab.example.com
    Redirect permanent / https://site1.lab.example.com/
</VirtualHost>
```

```bash
sudo apachectl configtest && sudo systemctl reload httpd
curl -kI https://site1.lab.example.com    # -k: accept the self-signed cert (labs only)
```

:::caution
Self-signed certificates are fine for labs and internal testing. Public websites need a certificate from a trusted CA, or visitors see a scary warning.
:::

## Let's Encrypt: free trusted certificates

**Let's Encrypt** is a free, automated CA. The `certbot` tool proves you control the domain and installs the certificate.

```bash
sudo dnf install certbot python3-certbot-apache    # from EPEL on RHEL
sudo certbot --apache -d example.com -d www.example.com
sudo certbot renew --dry-run                        # test automatic renewal
```

Certbot normally proves control by answering a request on **port 80** from the internet. If the server is not reachable from the internet, use a **DNS challenge** instead.

:::note
Behind **Cloudflare** (like afrokernel.com), Cloudflare provides the public certificate for visitors. Your server does not need a public certificate of its own when traffic arrives through a Cloudflare Tunnel.
:::

## Inspect certificates

```bash
# what a server presents (dates, subject, issuer)
openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null \
  | openssl x509 -noout -subject -issuer -dates

# a certificate file on disk
openssl x509 -in /etc/pki/tls/certs/site1.crt -noout -text | less

# does a key match a certificate? (the two hashes must be identical)
openssl x509 -in site1.crt -noout -pubkey | sha256sum
openssl pkey -in site1.key -pubout | sha256sum
```

## Common HTTPS problems

| Symptom | Likely cause |
|---|---|
| Browser: "certificate not valid for this name" | `ServerName` and certificate name (SAN) differ |
| Browser: "expired" | Renewal failed: check `certbot renew` and its timer |
| curl: "unable to get local issuer certificate" | Missing intermediate (chain) on the server |
| Apache will not start after editing | Wrong file path, or the key does not match the certificate |
| `ERR_CONNECTION_REFUSED` on 443 | `mod_ssl` missing, or firewall closed |

## Hands-on lab

1. Install `mod_ssl` and open HTTPS in the firewall.
2. Create a self-signed certificate for `site1.lab.example.com` and configure an HTTPS virtual host.
3. Redirect HTTP to HTTPS and confirm with `curl -I` (expect `301`).
4. Inspect your certificate's dates and subject with `openssl`.

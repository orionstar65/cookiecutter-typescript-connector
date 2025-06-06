# `cookiecutter-typescript-connector`

## Description

`cookiecutter-typescript-connector` is a Cookiecutter template for generating
the stubs for an Express app implementing the Universal Connector Protocol
(UCP).

## Usage

Assuming you've completed [Setting Up TypeScript][0], you should be able to target
the `pryoninc` alias to render this as the base template for your new package.

```shell
$ cookiecutter pryoninc:cookiecutter-typescript-connector
You've downloaded /Users/cdimarebaits/.cookiecutters/cookiecutter-typescript-connector before. Is it okay to delete and re-download it? [y/n] (y):
Enter passphrase for key '/Users/cdimarebaits/.ssh/id_rsa':
  [1/8] author (Christian DiMare-Baits):
  [2/8] username (cdimarebaits):
  [3/8] email (cdimarebaits@pryoninc.com):
  [4/8] name (Hello Connector): Test Connector
  [5/8] slug (test-connector):
  [6/8] package (test_connector):
  [7/8] version (0.1.0):
  [8/8] description (Example connector app template.):
Initialized empty Git repository in /Users/cdimarebaits/Documents/bitbucket.org/pryoninc/projects/templates/cookiecutter-typescript-connector/test-connector/.git/
[main (root-commit) b4eca7b] Generated from pryoninc:cookiecutter-typescript-connector
 17 files changed, 8155 insertions(+)
 create mode 100644 .dockerignore
 create mode 100644 .gitignore
 create mode 100644 .npmrc
 create mode 100644 Dockerfile
 create mode 100644 README.md
 create mode 100644 TODO.md
 create mode 100644 bitbucket-pipelines.yaml
 create mode 100644 docker-compose.yaml
 create mode 100644 eslint.config.mjs
 create mode 100644 jest.config.js
 create mode 100644 package-lock.json
 create mode 100644 package.json
 create mode 100644 src/index.ts
 create mode 100644 src/routes.ts
 create mode 100644 src/settings.ts
 create mode 100644 test/pass.test.ts
 create mode 100644 tsconfig.json

added 534 packages, and audited 535 packages in 2s

84 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

The new package is generated in your current working directory.

```shell
cdimarebaits@JC4DTD9T9W cookiecutter-typescript-connector % ls test-connector
total 312K
   0 drwxr-xr-x 12 cdimarebaits staff  384 Nov 13 10:29 .git/
   0 drwxr-xr-x  5 cdimarebaits staff  160 Nov 13 10:29 src/
   0 drwxr-xr-x  3 cdimarebaits staff   96 Nov 13 10:29 test/
4.0K -rw-r--r--  1 cdimarebaits staff   52 Nov 13 10:29 .dockerignore
   0 -rw-r--r--  1 cdimarebaits staff    0 Nov 13 10:29 .env
4.0K -rw-r--r--  1 cdimarebaits staff 2.1K Nov 13 10:29 .gitignore
4.0K -rw-r--r--  1 cdimarebaits staff  275 Nov 13 10:29 .npmrc
4.0K -rw-r--r--  1 cdimarebaits staff  316 Nov 13 10:29 Dockerfile
4.0K -rw-r--r--  1 cdimarebaits staff  111 Nov 13 10:29 README.md
4.0K -rw-r--r--  1 cdimarebaits staff   78 Nov 13 10:29 TODO.md
4.0K -rw-r--r--  1 cdimarebaits staff 2.6K Nov 13 10:29 bitbucket-pipelines.yaml
4.0K -rw-r--r--  1 cdimarebaits staff  375 Nov 13 10:29 docker-compose.yaml
4.0K -rw-r--r--  1 cdimarebaits staff  217 Nov 13 10:29 eslint.config.mjs
4.0K -rw-r--r--  1 cdimarebaits staff  155 Nov 13 10:29 jest.config.js
264K -rw-r--r--  1 cdimarebaits staff 262K Nov 13 10:29 package-lock.json
4.0K -rw-r--r--  1 cdimarebaits staff 1.9K Nov 13 10:29 package.json
4.0K -rw-r--r--  1 cdimarebaits staff  290 Nov 13 10:29 tsconfig.json
...
```

Due to the `hooks/post_gen_project.sh` hook, you should have a new git
repository in your current working directory.

```shell
$ cd ./test-connector && git log
commit 665f447c5a5188dcf972ed9cf19abe980f5bcdd2 (HEAD -> main)
Author: Christian DiMare-Baits <cdimarebaits@pryoninc.com>
Date:   Mon Aug 26 09:51:32 2024 -0500

    Generated from pryoninc:cookiecutter-typescript-connector
```

When you are ready to publish your work, Create a New Bitbucket Repo
and push `main`.

Happy Templating!

[0]: https://pryoninc.atlassian.net/wiki/x/MgBbjw
# {{ cookiecutter.slug }}

## {{ cookiecutter.name }}

{{ cookiecutter.description }}

## Contributing

The following are the available list of `npm run {command}`:

```json
{
  "scripts": {
    "preformat": "git diff --quiet",
    "prepack": "npm run build",
    "pretest": "npm run lint",
    "preversion": "npm run test",
    "clean": "shx rm -rf ./dist ./.logs ./node_modules",
    "docker:build": "docker compose build --build-arg NPM_TOKEN=$(gcloud auth print-access-token)",
    "build": "tsc --build && tsc-alias",
    "format": "prettier --write src && git diff",
    "get:name": "npm pkg get name --workspaces=false | tr -d \\\"",
    "get:semver": "npm pkg get version --workspaces=false | tr -d \\\"",
    "get:semver:tag": "version=$(npm run version --silent) && echo \"v${version}\"",
    "get:home": "npm pkg get homepage --workspaces=false | tr -d \\\"",
    "lint": "tslint src/**/*.ts && prettier --check src",
    "login": "npx google-artifactregistry-auth",
    "login:helm": "gcloud auth application-default print-access-token | helm registry login -u oauth2accesstoken --password-stdin https://us-docker.pkg.dev",
    "start": "node dist/index.js",
    "test": "NODE_OPTIONS=\"--experimental-vm-modules\" jest",
    "postformat": "git commit -am \"'npm run format'\"",
    "postlogin": "gcloud auth configure-docker \"us-docker.pkg.dev\""
  }
}
```

## Releasing

```shell
$ npm version patch && git push && git push --tags
...
```

In the event the above command fails, you may need to delete and re-tag using
the following commands:

```shell
$ git tag --delete {{ tag }}
...

$ # only if the tag pushed, but the build failed
$ git push --delete origin {{ tag }}
...
```

#! /bin/bash

# # Submit a CURL to bitbucket to create an empty repository to push to
# curl https://api.bitbucket.org/2.0/repositories/pryoninc/{{ cookiecutter.slug }} \
#     -X POST \
#     -H "Content-Type: application/json" \
#     -d '{
#             "scm": "git",
#             "project": {
#                 "key": "BETA"
#             }
#         }'

# Create a git repository in the local package directory.
git init

# Install the project so that we can start using `npm run`
npm run login && npm install

# Initial commit
git add .
git commit -am "Generated from pryoninc:cookiecutter-typescript-connector"

# # Push the local repo to Bitbucket
# git remote add origin git@bitbucket.org:pryoninc/{{ cookiecutter.slug }}.git
# git push -u origin main



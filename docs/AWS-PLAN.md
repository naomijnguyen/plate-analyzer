# AWS Practice Plan

[Overview](../README.md) · [Architecture and hosting](ARCHITECTURE.md) · [Calculation notes](TECHNICAL.md)

> A step-by-step plan for running Plate Analyzer on AWS and learning the main cloud pieces along the way. Status on December 30, 2026: planned. Nothing has been created on AWS.

GitHub Pages stays the live demo until the AWS version passes the same checks.

## The path

```mermaid
flowchart LR
  A[1. Host the site] --> B[2. Automate deploys]
  B --> C[3. Add a Python API]
  C --> D[4. Write the setup as code]
  D --> E[5. Try containers]
```

| Step | What you build | What you practise |
|---|---|---|
| 1 | The site on S3 and CloudFront | Storage, content delivery, permissions |
| 2 | Deploys from GitHub Actions | Automated releases without stored passwords |
| 3 | A small Python API on Lambda | Python, APIs, serverless code |
| 4 | The same setup in Terraform or AWS CDK | Infrastructure as code |
| 5 | The API in a Docker container on ECS | Containers |

## Before you start

- [ ] Create an AWS account and turn on two-step sign-in for the main (root) user.
- [ ] Set up a separate everyday sign-in, and stop using the root user.
- [ ] Create a budget alert. It sends a warning but does **not** stop charges.
- [ ] Pick one region and write it here.
- [ ] Keep account numbers, keys and passwords out of this public repository.

## Step 1: Host the site

```mermaid
flowchart LR
  V[Visitor] --> CF[CloudFront: fast delivery and HTTPS]
  CF --> S3[S3: private file storage]
```

- [ ] Build with `npm run build`. The app will sit at the root of its address, so it does not need the Pages setting.
- [ ] Create a **private** S3 bucket and upload `dist/`.
- [ ] Create a CloudFront distribution that can read the bucket through origin access control, with `index.html` as the default page.
- [ ] Run the browser tests against the new address using `TEST_BASE_URL`.

**Done when** the CloudFront address works, the bucket itself cannot be opened directly, and the browser tests pass.

## Step 2: Automate deploys

- [ ] Let GitHub Actions sign in to AWS with short-lived access (OIDC), so no AWS key is stored in GitHub.
- [ ] Allow only this repository's deploy job, and only the bucket and distribution it needs.
- [ ] Deploy after the existing checks pass, then clear CloudFront's saved copy of `index.html`.

**Done when** a change to `main` appears on the AWS site by itself, and a pull request cannot deploy.

## Step 3: Add a Python API

```mermaid
flowchart LR
  B[React app in the browser] -->|sample plate| G[API Gateway]
  G --> L[Lambda: Python and SciPy]
  L -->|curve and concentrations| B
```

- [ ] Write a small Python version of the ELISA curve fit in [`elisa.js`](../src/elisa.js).
- [ ] Check it against the same test numbers as the JavaScript version.
- [ ] Limit request size and rate, and do not log plate readings.
- [ ] Show it as a separate, clearly labelled comparison that uses the sample plate.

**Done when** both versions agree on the sample plate within a stated tolerance.

## Step 4: Write the setup as code

- [ ] Describe steps 1 to 3 in Terraform **or** AWS CDK.
- [ ] Delete the hand-made version and recreate it from the code.

**Done when** one command creates everything and another removes it.

## Step 5: Try containers

- [ ] Package the Python API with Docker and run it on your Mac.
- [ ] Run it on ECS, take notes and screenshots, then remove it.

**Done when** you can explain when a container is a better choice than Lambda.

## Decisions and tradeoffs

| Choice | Why | What it costs |
|---|---|---|
| Start with this app | It has no server, database or keys | Python has to be added later |
| Keep browser calculations as the default | The app promises that plate data is not uploaded | The API is a learning example, not a replacement |
| Lambda before containers | It runs only when called | Slower first request, and package size limits |
| Set it up by hand once, then use code | You learn what each part does | Some repeated work |
| Containers last and temporary | They can cost money while idle | Less time with a tool many jobs mention |

**Terraform or CDK?** Terraform works across cloud providers. CDK lets you write the setup in TypeScript, but only for AWS. Choose the one your target roles mention most.

## Cleaning up

After each session, check the billing page and remove anything you are not using. Look for running containers, load balancers and stored files.

## Notes as you go

Record the date, what worked, what broke and how you fixed it. These notes become the case study.

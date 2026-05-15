# Practice 10 - CI + Deployment

Solutions for `eu-node-basics-workshop` Practice 10.

## Completed exercises

- `10.1 ENV CONFIG` - `solutions/env_config.js`
- `10.2 GITHUB ACTIONS` - `.github/workflows/autograde.yml`
- `10.3 PRODUCTION HARDENING` - `solutions/production_hardening.js`

## Run locally

```bash
npm test
```

```bash
PORT=3000 node solutions/env_config.js
```

```bash
PORT=3000 node solutions/production_hardening.js
```

## Workshop verification

Use the interactive module and choose Verify for each task:

```bash
npx eu-node-basics-workshop
```

Files to pass into the verifier:

- `solutions/env_config.js`
- `solutions/github_actions.js` for workshop Verify
- `.github/workflows/autograde.yml` for real GitHub Actions
- `solutions/production_hardening.js`

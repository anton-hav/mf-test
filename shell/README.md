# Run as standalone app
```bash
npm run preview
```

# Run as standalone docker app
## Use Docker file
```bash
docker build --build-arg MF_BUTTON_URL="http://localhost:8081/assets/remoteEntry.js" -t shell-stln .
```

```bash
docker run -p 8080:80 shell-stln
```

## Use Docker compose
```bash
docker compose up --build
```
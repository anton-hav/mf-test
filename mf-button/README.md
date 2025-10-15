# Run as standalone app
```bash
npm run preview
```

# Run as standalone docker app
## Use Docker file
```bash
docker build -t mf-button-stln .
```

```bash
docker run -p 8081:80 mf-button-stln
```

## Use Docker compose
```bash
docker compose up --build
```
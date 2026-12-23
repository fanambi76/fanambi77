# Portfolio SOC Analyst N1 (React + Tailwind)

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # génère dist/
```

## Personnaliser
Tout le contenu (textes FR/EN, contacts, formation, projets, compétences) est dans `src/data.js`.
Pour le CV : placer le PDF dans `public/` puis mettre `cv: '/cv-fanambi.pdf'`.

## Déployer sur Netlify
Pousser le projet sur GitHub puis « Add new site > Import an existing project ».
`netlify.toml` contient déjà la configuration.

## Formulaire de contact
Dans Netlify : activer la détection des formulaires (Forms), redéployer, puis ajouter une notification par e-mail.

# Configuration EmailJS

Pour que le formulaire de contact fonctionne et envoie des emails automatiquement, vous devez configurer EmailJS.

## Étapes de configuration :

1. **Créer un compte EmailJS**
   - Allez sur https://www.emailjs.com/
   - Créez un compte gratuit (100 emails/mois gratuits)

2. **Ajouter un service email**
   - Dans le dashboard, allez dans "Email Services"
   - Cliquez sur "Add New Service"
   - Choisissez votre fournisseur email (Gmail, Outlook, etc.)
   - Suivez les instructions pour connecter votre compte

3. **Créer un template d'email**
   - Allez dans "Email Templates"
   - Cliquez sur "Create New Template"
   - Utilisez les variables suivantes dans votre template :
     - `{{from_name}}` - Nom de l'expéditeur
     - `{{from_email}}` - Email de l'expéditeur
     - `{{message}}` - Message
     - `{{to_email}}` - Email du destinataire (issa@nla-tech.com)
   - Configurez le sujet et le corps de l'email
   - Sauvegardez le template

4. **Récupérer vos clés**
   - Allez dans "Account" > "General"
   - Copiez votre "Public Key"
   - Dans "Email Services", copiez votre "Service ID"
   - Dans "Email Templates", copiez votre "Template ID"

5. **Créer un fichier .env**
   - Créez un fichier `.env` à la racine du dossier `portfolio/`
   - Ajoutez vos clés :
   ```
   VITE_EMAILJS_SERVICE_ID=votre_service_id
   VITE_EMAILJS_TEMPLATE_ID=votre_template_id
   VITE_EMAILJS_PUBLIC_KEY=votre_public_key
   ```
   - ⚠️ **Important** : Ne commitez JAMAIS le fichier `.env` avec vos vraies clés ! Il est déjà dans `.gitignore`

6. **Redémarrer le serveur de développement**
   - Arrêtez le serveur (Ctrl+C)
   - Relancez `npm run dev`

## Exemple de template EmailJS :

**Sujet :**
```
Contact from {{from_name}}
```

**Corps :**
```
Nouveau message du formulaire de contact

Nom: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
Cet email a été envoyé depuis le portfolio de Issa.
```

## Note pour la production :

Si vous déployez sur Lovable ou un autre service, vous devrez aussi ajouter ces variables d'environnement dans les paramètres de déploiement de votre plateforme.



const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen py-16 px-4">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Politique de confidentialité</h1>
        <p className="text-muted-foreground mb-6">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
        
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">1. Collecte des informations</h2>
          <p className="text-foreground/80 leading-relaxed">
            Nous collectons les informations que vous nous fournissez directement lorsque vous utilisez le formulaire de contact, notamment votre nom, adresse e-mail et le contenu de votre message. Ces données sont utilisées uniquement pour répondre à vos demandes.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">2. Utilisation des données</h2>
          <p className="text-foreground/80 leading-relaxed">
            Les informations collectées sont utilisées pour communiquer avec vous, répondre à vos questions et améliorer nos services. Nous ne vendons ni ne partageons vos données personnelles avec des tiers.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">3. Sécurité</h2>
          <p className="text-foreground/80 leading-relaxed">
            Nous mettons en œuvre des mesures de sécurité pour protéger vos informations personnelles contre tout accès non autorisé, altération ou destruction.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">4. Vos droits</h2>
          <p className="text-foreground/80 leading-relaxed">
            Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Pour exercer ces droits, contactez-nous via le formulaire de contact.
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

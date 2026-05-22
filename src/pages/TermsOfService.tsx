const TermsOfService = () => {
  return (
    <div className="min-h-screen py-16 px-4">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Conditions générales d'utilisation</h1>
        <p className="text-muted-foreground mb-6">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
        
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">1. Objet</h2>
          <p className="text-foreground/80 leading-relaxed">
            Les présentes conditions régissent l'utilisation de ce site web portfolio, qui présente les projets et compétences en data science et intelligence artificielle de son auteur.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">2. Propriété intellectuelle</h2>
          <p className="text-foreground/80 leading-relaxed">
            L'ensemble du contenu de ce site (textes, images, code) est protégé par le droit d'auteur. Toute reproduction ou utilisation sans autorisation préalable est interdite.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">3. Responsabilité</h2>
          <p className="text-foreground/80 leading-relaxed">
            Les informations fournies sur ce site le sont à titre indicatif. L'auteur ne peut être tenu responsable des erreurs ou omissions contenues dans ces informations.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">4. Liens externes</h2>
          <p className="text-foreground/80 leading-relaxed">
            Ce site peut contenir des liens vers des sites tiers. L'auteur n'est pas responsable du contenu de ces sites externes.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsOfService;

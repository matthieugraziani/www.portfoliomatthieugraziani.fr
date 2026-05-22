const CookiePolicy = () => {
  return (
    <div className="min-h-screen py-16 px-4">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Politique de cookies</h1>
        <p className="text-muted-foreground mb-6">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
        
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">1. Qu'est-ce qu'un cookie ?</h2>
          <p className="text-foreground/80 leading-relaxed">
            Un cookie est un petit fichier texte stocké sur votre appareil lors de la visite d'un site web. Il permet de mémoriser vos préférences et d'améliorer votre expérience de navigation.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">2. Cookies utilisés</h2>
          <p className="text-foreground/80 leading-relaxed">
            Ce site utilise uniquement des cookies techniques nécessaires à son bon fonctionnement (par exemple, pour mémoriser vos préférences d'affichage). Aucun cookie de traçage publicitaire n'est utilisé.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">3. Gestion des cookies</h2>
          <p className="text-foreground/80 leading-relaxed">
            Vous pouvez à tout moment désactiver les cookies dans les paramètres de votre navigateur. Notez que certaines fonctionnalités du site pourraient ne plus fonctionner correctement.
          </p>
        </section>
      </div>
    </div>
  );
};

export default CookiePolicy;

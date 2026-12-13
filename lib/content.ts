export const QARE_URL =
  "https://www.qare.fr/praticien/69fca90c4c4ffa002f7a3001?all=true&selectedSpeciality=psychologist&standardizedMotives=";
export const RPPS = "10111858667";
export const PORTRAIT_SRC: string | null = "/photo-doriane.jpg";

export const nav = [
  { label: "Accueil", href: "#accueil" },
  { label: "Qui suis-je ?", href: "#qui-suis-je" },
  { label: "Cadre et tarif", href: "#cadre-tarif" },
  { label: "FAQ", href: "#faq" },
] as const;

export const concerns = [
  { icon: "wave", title: "Stress et anxiété", text: "Les inquiétudes, les ruminations ou les crises d’angoisse prennent trop de place." },
  { icon: "people", title: "Difficultés relationnelles ou professionnelles", text: "Une séparation, un deuil, des conflits ou un épuisement bouleversent vos repères." },
  { icon: "spark", title: "Manque de confiance", text: "Le regard des autres ou la peur de mal faire vous empêchent d’avancer sereinement." },
  { icon: "heart", title: "Émotions envahissantes", text: "Vos émotions sont parfois difficiles à comprendre ou à traverser." },
  { icon: "globe", title: "Entre plusieurs cultures", text: "L’adaptation, les discriminations ou des références culturelles différentes peuvent peser sur votre quotidien." },
] as const;

export const principles = [
  { id: "ecouter", label: "Écouter", text: "Créer un espace où vous pouvez déposer ce qui vous préoccupe, à votre rythme et sans jugement." },
  { id: "comprendre", label: "Comprendre", text: "Mettre du sens sur ce que vous vivez, en tenant compte de votre histoire et de votre environnement." },
  { id: "collaborer", label: "Collaborer", text: "Avancer ensemble, avec une démarche adaptée à vos besoins, vos ressources et vos objectifs." },
  { id: "reponses", label: "Trouver vos propres réponses", text: "Vous accompagner pour retrouver vos repères et construire des solutions qui vous ressemblent." },
] as const;

export const steps = [
  { title: "Je me présente", text: "Je vous explique qui je suis et comment se déroule mon accompagnement." },
  { title: "Vous prenez la parole", text: "Vous me parlez de ce qui vous amène, à votre rythme, en commençant par ce qui vous vient, même si votre demande est encore floue. Vous n’avez rien à préparer." },
  { title: "Nous faisons le point ensemble", text: "Nous voyons si mon accompagnement correspond à ce dont vous avez besoin." },
  { title: "Vous restez libre", text: "Il n’y a aucun engagement : vous pouvez continuer, espacer les séances ou ne pas donner suite." },
] as const;

export const consultationFacts = [
  { icon: "clock", title: "Environ 45 min" },
  { icon: "camera", title: "En visio, sur téléphone, tablette ou ordinateur" },
  { icon: "lock", title: "Individuel et confidentiel" },
] as const;

export const faqs = [
  { q: "Comment savoir si j’ai besoin de consulter ?", a: "Il n’est pas toujours évident de savoir si le moment est venu de consulter un psychologue. Vous n’avez pas besoin d’avoir une difficulté précise, ni de vous sentir ‘suffisamment’ mal, pour prendre rendez-vous avec moi. Le simple sentiment que quelque chose ne va plus comme avant, que vous vous sentez bloqué.e, épuisé.e ou que vous avez du mal à avancer est une raison suffisante pour demander un accompagnement psychologique. Si vous hésitez encore, vous pouvez simplement me contacter pour m’expliquer ce qui vous amène. Le premier échange permet de faire le point sur votre situation, vos attentes et votre demande, et de voir si mon approche et ma façon de travailler peuvent vous correspondre." },
  { q: "Et si je ne sais pas quoi dire durant la séance ?", a: "Il n’y a pas de \"bonne\" ou de \"mauvaise\" façon de s’exprimer en séance. Les silences, les hésitations ou les idées qui s’emmêlent font partie du processus. Vous n’avez pas besoin de trouver les bons mots ni de savoir par où commencer : je suis là pour vous aider à mettre des mots sur ce que vous ressentez et traversez, pas pour évaluer votre façon de vous exprimer." },
  { q: "À quelle fréquence faut-il consulter ?", a: "Il n'y a pas de rythme imposé : nous définissons ensemble la fréquence la plus adaptée à votre situation et à vos besoins. La fréquence des séances évolue ensuite avec vous : selon les changements dans votre vie, vos besoins du moment, et la progression du travail thérapeutique lui-même. Chaque travail thérapeutique entamé ensemble a une fin. Mon rôle est de vous accompagner jusqu'à ce que vous ayez les outils pour continuer le chemin sans moi." },
  { q: "Les consultations sont-elles confidentielles ?", a: "Oui. Les consultations sont confidentielles et les échanges tenus au sein de l'espace thérapeutique restent privés, dans le respect du cadre professionnel et déontologique. En tant que psychologue, je suis tenue au secret professionnel : ce que vous partagez en séance n’a pas vocation à sortir de l'espace thérapeutique sans votre accord. Certaines situations prévues par la loi peuvent toutefois constituer des exceptions au secret professionnel." },
  { q: "Les consultations peuvent-elles être remboursées ?", a: "Certaines mutuelles remboursent les séances de psychologie. Psychologue diplômée et officiellement enregistrée (mon numéro RPPS figure sur les justificatifs), mes séances peuvent être remboursées si votre contrat le prévoit. Renseignez-vous auprès de votre mutuelle pour connaître ses modalités." },
] as const;

export const testimonials = [
  "« J’ai adoré ce premier rendez-vous, qui sera loin d’être le dernier ! Dès le début, j’ai été mise en confiance, ce qui m’a permis d’aborder des sujets profonds sans inquiétude. Ensemble, nous avons pu mettre des mots sur certains fonctionnements que je n’arrivais pas à identifier seule. Je repars avec l’impression d’être vraiment écoutée et comprise. »",
  "« Doriane est d’une excellente écoute. Je travaille avec elle depuis un petit moment et elle me permet de voir les choses sous de nouvelles perspectives. Pertinente et bienveillante, elle permet de se sentir en sécurité et en confiance. »",
  "« J’ai eu une très bonne expérience avec Doriane. Dès nos premiers échanges, je me suis senti écouté et compris, sans jugement. Son écoute, sa bienveillance et ses conseils pertinents m’ont permis de prendre du recul. Je recommande sincèrement Doriane pour son professionnalisme. »",
] as const;

export const legalLinks = ["Mentions légales", "Politique de confidentialité", "Cookies"] as const;

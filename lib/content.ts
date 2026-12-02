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
  { icon: "wave", title: "Stress ou anxiété", text: "Vous vous sentez souvent sous pression, envahi·e par vos pensées ou en difficulté pour retrouver votre calme." },
  { icon: "people", title: "Famille, couple ou travail", text: "Une relation, un changement ou une situation professionnelle prend beaucoup de place dans votre quotidien." },
  { icon: "spark", title: "Confiance en soi", text: "Vous doutez de vous, vous vous comparez beaucoup ou avez du mal à prendre votre place." },
  { icon: "heart", title: "Émotions", text: "Vous traversez une période où vos émotions semblent difficiles à comprendre, à accueillir ou à exprimer." },
  { icon: "wave", title: "Tiraillé entre différentes références culturelles", text: "Quitter son pays, s'adapter à un nouveau mode de vie, subir des discriminations ou du racisme ordinaire, composer avec des systèmes culturels parfois opposés, y compris au sein de son couple: ces expériences pèsent. Et non, ce n'est pas « dans votre tête »." },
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
  { icon: "clock", title: "45 min", text: "Durée approximative" },
  { icon: "camera", title: "En visio", text: "Téléphone, ordinateur ou tablette" },
  { icon: "lock", title: "Confidentiel", text: "Un cadre professionnel et sécurisé" },
] as const;

export const faqs = [
  { q: "Comment savoir si j’ai besoin de consulter ?", a: "Il n’est pas toujours évident de savoir si le moment est venu de consulter un psychologue. Vous n’avez pas besoin d’avoir une difficulté précise, ni de vous sentir ‘suffisamment’ mal, pour prendre rendez-vous avec moi. Le simple sentiment que quelque chose ne va plus comme avant, que vous vous sentez bloqué.e, épuisé.e ou que vous avez du mal à avancer est une raison suffisante pour demander un accompagnement psychologique. Si vous hésitez encore, vous pouvez simplement me contacter pour m’expliquer ce qui vous amène." },
  { q: "Et si je ne sais pas quoi dire durant la séance ?", a: "Non. Vous n’avez rien à préparer et il n’est pas nécessaire de savoir précisément par où commencer. Nous pouvons prendre le temps de faire le point ensemble." },
  { q: "À quelle fréquence faut-il consulter ?", a: "Le rythme se construit ensemble selon votre situation, vos besoins et ce qui vous convient. Il peut évoluer au fil de l’accompagnement." },
  { q: "Les consultations sont-elles confidentielles ?", a: "Oui. Les échanges s’inscrivent dans un cadre confidentiel et professionnel. La visioconférence se déroule via la plateforme sécurisée Qare." },
  { q: "Les consultations peuvent-elles être remboursées ?", a: "Psychologue diplômée et officiellement enregistrée (mon numéro RPPS figure sur les justificatifs), mes séances peuvent être remboursées si votre contrat le prévoit. Renseignez-vous auprès de votre mutuelle pour connaître ses modalités." },
] as const;

export const testimonials = [
  "« J’ai adoré ce premier rendez-vous, qui sera loin d’être le dernier ! Dès le début, j’ai été mise en confiance, ce qui m’a permis d’aborder des sujets profonds sans inquiétude. Ensemble, nous avons pu mettre des mots sur certains fonctionnements que je n’arrivais pas à identifier seule. Je repars avec l’impression d’être vraiment écoutée et comprise. »",
  "« Doriane est d’une excellente écoute. Je travaille avec elle depuis un petit moment et elle me permet de voir les choses sous de nouvelles perspectives. Pertinente et bienveillante, elle permet de se sentir en sécurité et en confiance. »",
  "« J’ai eu une très bonne expérience avec Doriane. Dès nos premiers échanges, je me suis senti écouté et compris, sans jugement. Son écoute, sa bienveillance et ses conseils pertinents m’ont permis de prendre du recul. Je recommande sincèrement Doriane pour son professionnalisme. »",
] as const;

export const legalLinks = ["Mentions légales", "Politique de confidentialité", "Cookies"] as const;

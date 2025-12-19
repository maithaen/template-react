import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Zap, 
  Server, 
  Database, 
  Container, 
  Languages, 
  Palette,
  ArrowRight,
  Github,
  ExternalLink
} from "lucide-react"

export function HomePage() {
  const { t } = useTranslation()

  const features = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: t("home.features.react.title"),
      description: t("home.features.react.description"),
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Server className="h-8 w-8" />,
      title: t("home.features.gofiber.title"),
      description: t("home.features.gofiber.description"),
      color: "from-cyan-500 to-teal-500",
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: t("home.features.mongodb.title"),
      description: t("home.features.mongodb.description"),
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <Container className="h-8 w-8" />,
      title: t("home.features.docker.title"),
      description: t("home.features.docker.description"),
      color: "from-blue-600 to-indigo-600",
    },
    {
      icon: <Languages className="h-8 w-8" />,
      title: t("home.features.i18n.title"),
      description: t("home.features.i18n.description"),
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: t("home.features.theme.title"),
      description: t("home.features.theme.description"),
      color: "from-orange-500 to-red-500",
    },
  ]

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-8 md:p-12 text-white">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
            {t("home.title")}
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-8">
            {t("home.subtitle")}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" variant="secondary" className="gap-2 group">
              {t("home.getStarted")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2 border-white/30 text-white hover:bg-white/10">
              <Github className="h-4 w-4" />
              GitHub
              <ExternalLink className="h-3 w-3" />
            </Button>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      </section>

      {/* Features Section */}
      <section>
        <h2 className="text-3xl font-bold mb-8 gradient-text">
          {t("home.features.title")}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardHeader>
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} text-white mb-4 shadow-lg`}>
                  {feature.icon}
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "React Version", value: "18+" },
          { label: "Go Version", value: "1.21+" },
          { label: "TypeScript", value: "5.0+" },
          { label: "Docker Ready", value: "✓" },
        ].map((stat, index) => (
          <Card key={index} className="text-center p-6">
            <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </Card>
        ))}
      </section>
    </div>
  )
}

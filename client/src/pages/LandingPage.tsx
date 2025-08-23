import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Shield,
  Zap,
  Users,
  CheckCircle,
  Star,
  Lock,
  Mail,
  Smartphone,
  Github,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const LandingPage: React.FC = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: Shield,
      title: "Secure Authentication",
      description:
        "Enterprise-grade security with JWT tokens and encrypted passwords",
    },
    {
      icon: Mail,
      title: "Email Verification",
      description: "OTP-based email verification system for enhanced security",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Built with modern technologies for optimal performance",
    },
    {
      icon: Smartphone,
      title: "Mobile Responsive",
      description: "Perfect experience across all devices and screen sizes",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Product Manager",
      content:
        "This template saved us weeks of development time. The code quality is excellent and it's so easy to customize!",
      rating: 5,
    },
    {
      name: "Mike Chen",
      role: "Full Stack Developer",
      content:
        "Finally, an auth template that doesn't feel like a black box. Clean code, great documentation, and actually customizable.",
      rating: 5,
    },
    {
      name: "Emily Davis",
      role: "Startup Founder",
      content:
        "We went from idea to MVP in days instead of weeks. This template handled all the boring stuff so we could focus on our unique features.",
      rating: 5,
    },
  ];

  return (
    <div className="theme-page">
      {/* Hero Section */}
      <section className="theme-bg-gradient-soft">
        <div className="theme-container theme-section">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-8">
              <a
                href="https://github.com/tarinagarwal/MongoDB-Auth"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center theme-badge-primary mb-6 px-2 py-1 "
              >
                <Github className="w-4 h-4 mr-2" />
                Star on Github
              </a>

              <h1 className="text-4xl lg:text-7xl font-bold theme-text-primary mb-6 theme-text-balance">
                Authentication Template
                <span className="theme-text-gradient block">
                  For Developers
                </span>
              </h1>
              <p className="text-xl lg:text-2xl theme-text-secondary mb-8 max-w-3xl mx-auto theme-text-balance">
                Skip the authentication boilerplate. Start with a complete,
                secure foundation and focus on building your unique features.
                Customize everything to match your brand.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              {isAuthenticated ? (
                <Link
                  to="/profile"
                  className="theme-btn-primary text-lg px-8 py-4 group"
                >
                  View Profile
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/signup"
                    className="theme-btn-primary text-lg px-8 py-4 group"
                  >
                    Try Now
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold theme-text-primary mb-2">
                  100%
                </div>
                <div className="theme-text-muted">Customizable</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold theme-text-primary mb-2">
                  5min
                </div>
                <div className="theme-text-muted">Setup Time</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="theme-section">
        <div className="theme-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold theme-text-primary mb-6">
              What's Included
            </h2>
            <p className="text-xl theme-text-secondary max-w-2xl mx-auto">
              A complete authentication system with all the components you need
              to start building your application immediately.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="theme-card-hover group">
                  <div className="theme-card-body text-center">
                    <div className="theme-icon-container-primary mx-auto mb-6">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold theme-text-primary mb-4">
                      {feature.title}
                    </h3>
                    <p className="theme-text-secondary">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="theme-section bg-neutral-50">
        <div className="theme-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold theme-text-primary mb-6">
              How to Use This Template
            </h2>
            <p className="text-xl theme-text-secondary max-w-2xl mx-auto">
              Transform this template into your unique application
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 theme-bg-gradient rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                1
              </div>
              <h3 className="text-xl font-semibold theme-text-primary mb-4">
                Clone & Setup
              </h3>
              <p className="theme-text-secondary">
                Clone the repository, install dependencies, and configure your
                environment variables
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 theme-bg-gradient rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                2
              </div>
              <h3 className="text-xl font-semibold theme-text-primary mb-4">
                Customize Design
              </h3>
              <p className="theme-text-secondary">
                Update the landing page, navigation, colors, and branding to
                match your project
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 theme-bg-gradient rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                3
              </div>
              <h3 className="text-xl font-semibold theme-text-primary mb-4">
                Add Your Features
              </h3>
              <p className="theme-text-secondary">
                Build your unique application features on top of the secure
                authentication foundation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="theme-section">
        <div className="theme-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold theme-text-primary mb-6">
              Perfect For
            </h2>
            <p className="text-xl theme-text-secondary max-w-2xl mx-auto">
              Ideal starting point for various types of applications
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="theme-card">
              <div className="theme-card-body text-center">
                <div className="theme-icon-container-primary mx-auto mb-6">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold theme-text-primary mb-4">
                  SaaS Applications
                </h3>
                <p className="theme-text-secondary">
                  Perfect foundation for subscription-based services,
                  dashboards, and multi-tenant applications
                </p>
              </div>
            </div>

            <div className="theme-card">
              <div className="theme-card-body text-center">
                <div className="theme-icon-container-primary mx-auto mb-6">
                  <Smartphone className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold theme-text-primary mb-4">
                  Mobile-First Apps
                </h3>
                <p className="theme-text-secondary">
                  Responsive design that works perfectly on all devices, ready
                  for PWA conversion
                </p>
              </div>
            </div>

            <div className="theme-card">
              <div className="theme-card-body text-center">
                <div className="theme-icon-container-primary mx-auto mb-6">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold theme-text-primary mb-4">
                  MVP Development
                </h3>
                <p className="theme-text-secondary">
                  Skip months of authentication development and focus on
                  validating your core business idea
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="theme-section">
        <div className="theme-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold theme-text-primary mb-6">
              Template Features
            </h2>
            <p className="text-xl theme-text-secondary max-w-2xl mx-auto">
              Everything you need is already built and ready to customize
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold theme-text-primary mb-6">
                🎨 Ready-to-Customize Components
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-success-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium theme-text-primary">
                      Responsive Navigation
                    </p>
                    <p className="theme-text-secondary text-sm">
                      Mobile menu, user dropdown, placeholder links ready for
                      your pages
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-success-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium theme-text-primary">
                      Landing Page Template
                    </p>
                    <p className="theme-text-secondary text-sm">
                      Hero section, features, testimonials - all ready to
                      customize
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-success-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium theme-text-primary">
                      Theme System
                    </p>
                    <p className="theme-text-secondary text-sm">
                      Semantic CSS classes, easy color customization, consistent
                      design
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-success-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium theme-text-primary">
                      Route Structure
                    </p>
                    <p className="theme-text-secondary text-sm">
                      Public and protected routes organized, easy to add your
                      pages
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold theme-text-primary mb-6">
                🔐 Complete Authentication
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-success-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium theme-text-primary">
                      User Registration
                    </p>
                    <p className="theme-text-secondary text-sm">
                      Email verification, password validation, duplicate
                      checking
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-success-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium theme-text-primary">
                      Secure Login
                    </p>
                    <p className="theme-text-secondary text-sm">
                      JWT tokens, password hashing, session management
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-success-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium theme-text-primary">
                      Password Reset
                    </p>
                    <p className="theme-text-secondary text-sm">
                      Email-based reset, secure tokens, expiration handling
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-success-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium theme-text-primary">
                      Profile Management
                    </p>
                    <p className="theme-text-secondary text-sm">
                      Update user info, account settings, verification status
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Code Example */}
      <section className="theme-section bg-neutral-50">
        <div className="theme-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold theme-text-primary mb-6">
              Start Building Immediately
            </h2>
            <p className="text-xl theme-text-secondary max-w-2xl mx-auto">
              The app structure is ready - just add your protected routes and
              start building
            </p>
          </div>

          <div className="theme-card max-w-4xl mx-auto">
            <div className="theme-card-body">
              <div className="bg-neutral-900 rounded-lg p-6 text-green-400 font-mono text-sm overflow-x-auto">
                <div className="text-neutral-500 mb-2">
                  // Add your protected routes in App.tsx
                </div>
                <div className="text-blue-400">&lt;Route</div>
                <div className="ml-4">
                  <span className="text-yellow-300">path</span>=
                  <span className="text-green-300">"/dashboard"</span>
                </div>
                <div className="ml-4">
                  <span className="text-yellow-300">element</span>={"{"}
                </div>
                <div className="ml-8">
                  <span className="text-blue-400">&lt;ProtectedRoute&gt;</span>
                </div>
                <div className="ml-12">
                  <span className="text-blue-400">&lt;YourDashboard</span>{" "}
                  <span className="text-blue-400">/&gt;</span>
                </div>
                <div className="ml-8">
                  <span className="text-blue-400">&lt;/ProtectedRoute&gt;</span>
                </div>
                <div className="ml-4">{"}"}</div>
                <div className="text-blue-400">/&gt;</div>
                <div className="mt-4 text-neutral-500">
                  // Authentication is handled automatically! 🎉
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="theme-bg-gradient text-white">
        <div className="theme-container theme-section text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to Build Something Amazing?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Skip the authentication boilerplate and start building your unique
            features today. This template gives you everything you need.
          </p>

          {!isAuthenticated && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="bg-white text-brand-600 hover:bg-neutral-50 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 hover:scale-105 inline-flex items-center justify-center"
              >
                Try Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;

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
        "This authentication system saved us weeks of development time. Highly recommended!",
      rating: 5,
    },
    {
      name: "Mike Chen",
      role: "Full Stack Developer",
      content:
        "Clean, secure, and easy to integrate. Perfect for any modern web application.",
      rating: 5,
    },
    {
      name: "Emily Davis",
      role: "Startup Founder",
      content:
        "The theming system is incredible. We customized it for our brand in minutes.",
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
              <div className="inline-flex items-center theme-badge-primary mb-6">
                <Star className="w-4 h-4 mr-2" />
                Trusted by 10,000+ developers
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold theme-text-primary mb-6 theme-text-balance">
                Secure Authentication
                <span className="theme-text-gradient block">Made Simple</span>
              </h1>
              <p className="text-xl lg:text-2xl theme-text-secondary mb-8 max-w-3xl mx-auto theme-text-balance">
                A complete authentication system with modern design, enterprise
                security, and customizable theming. Get your app up and running
                in minutes.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              {isAuthenticated ? (
                <Link
                  to="/profile"
                  className="theme-btn-primary text-lg px-8 py-4"
                >
                  Go to Dashboard
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/signup"
                    className="theme-btn-primary text-lg px-8 py-4 group"
                  >
                    Get Started Free
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                  <Link
                    to="/login"
                    className="theme-btn-secondary text-lg px-8 py-4"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold theme-text-primary mb-2">
                  99.9%
                </div>
                <div className="theme-text-muted">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold theme-text-primary mb-2">
                  10k+
                </div>
                <div className="theme-text-muted">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold theme-text-primary mb-2">
                  24/7
                </div>
                <div className="theme-text-muted">Support</div>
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
              Everything You Need
            </h2>
            <p className="text-xl theme-text-secondary max-w-2xl mx-auto">
              Built with modern technologies and best practices for security,
              performance, and user experience.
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
              How It Works
            </h2>
            <p className="text-xl theme-text-secondary max-w-2xl mx-auto">
              Get started in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 theme-bg-gradient rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                1
              </div>
              <h3 className="text-xl font-semibold theme-text-primary mb-4">
                Sign Up
              </h3>
              <p className="theme-text-secondary">
                Create your account with email verification for enhanced
                security
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 theme-bg-gradient rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                2
              </div>
              <h3 className="text-xl font-semibold theme-text-primary mb-4">
                Verify Email
              </h3>
              <p className="theme-text-secondary">
                Enter the 6-digit OTP code sent to your email address
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 theme-bg-gradient rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                3
              </div>
              <h3 className="text-xl font-semibold theme-text-primary mb-4">
                Start Building
              </h3>
              <p className="theme-text-secondary">
                Access your dashboard and start using the platform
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
              What Developers Say
            </h2>
            <p className="text-xl theme-text-secondary max-w-2xl mx-auto">
              Join thousands of developers who trust our authentication system
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="theme-card">
                <div className="theme-card-body">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-warning-400 fill-current"
                      />
                    ))}
                  </div>
                  <p className="theme-text-secondary mb-6 italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 theme-bg-gradient rounded-full flex items-center justify-center text-white font-semibold mr-4">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold theme-text-primary">
                        {testimonial.name}
                      </div>
                      <div className="theme-text-muted text-sm">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="theme-bg-gradient text-white">
        <div className="theme-container theme-section text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of developers building secure applications with our
            authentication system.
          </p>

          {!isAuthenticated && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="bg-white text-brand-600 hover:bg-neutral-50 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 hover:scale-105 inline-flex items-center justify-center"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                to="/login"
                className="border-2 border-white text-white hover:bg-white hover:text-brand-600 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 inline-flex items-center justify-center"
              >
                Sign In
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;

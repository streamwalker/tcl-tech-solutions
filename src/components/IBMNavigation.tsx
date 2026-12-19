import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Search, ShoppingCart, Globe, MessageCircle, HelpCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const IBMNavigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="tcl-secondary-nav bg-white border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex shrink-0 items-center" aria-label="TCL Tech Solutions home">
              <img src="/assets/share/tcl-light.svg" alt="TCL Tech Solutions" width="1017" height="376" className="w-[124px] h-auto" />
            </Link>

            {/* Main Navigation - Desktop */}
            <div className="hidden xl:flex items-center space-x-4 text-sm">
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center space-x-1 text-foreground hover:text-primary transition-colors py-2">
                  <span className="font-medium">Services</span>
                  <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-80 p-4">
                  <div className="grid gap-4">
                    <div>
                      <h3 className="font-semibold mb-2">Home Solutions</h3>
                      <Link to="/services#smart-home">
                        <DropdownMenuItem className="flex flex-col items-start p-3 cursor-pointer">
                          <div className="font-medium">Smart Home Automation</div>
                          <div className="text-sm text-muted-foreground">Complete automation solutions</div>
                        </DropdownMenuItem>
                      </Link>
                      <Link to="/services#home-theater">
                        <DropdownMenuItem className="flex flex-col items-start p-3 cursor-pointer">
                          <div className="font-medium">Home Theater Technology</div>
                          <div className="text-sm text-muted-foreground">Theater and media systems</div>
                        </DropdownMenuItem>
                      </Link>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Business Solutions</h3>
                      <Link to="/services#enterprise-networks">
                        <DropdownMenuItem className="flex flex-col items-start p-3 cursor-pointer">
                          <div className="font-medium">Enterprise Networks</div>
                          <div className="text-sm text-muted-foreground">Enterprise technology solutions</div>
                        </DropdownMenuItem>
                      </Link>
                    </div>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center space-x-1 text-foreground hover:text-primary transition-colors py-2">
                  <span className="font-medium">Solutions</span>
                  <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-80 p-4">
                  <div className="grid gap-4">
                    <Link to="/dashboard">
                      <DropdownMenuItem className="flex flex-col items-start p-3 cursor-pointer">
                        <div className="font-medium">Workforce Management</div>
                        <div className="text-sm text-muted-foreground">AI-powered workforce analytics</div>
                      </DropdownMenuItem>
                    </Link>
                    <Link to="/omnicode">
                      <DropdownMenuItem className="flex flex-col items-start p-3 cursor-pointer">
                        <div className="font-medium">OmniCode Platform</div>
                        <div className="text-sm text-muted-foreground">Advanced development tools</div>
                      </DropdownMenuItem>
                    </Link>
                    <Link to="/education">
                      <DropdownMenuItem className="flex flex-col items-start p-3 cursor-pointer">
                        <div className="font-medium">Education & Resources</div>
                        <div className="text-sm text-muted-foreground">Technology learning center</div>
                      </DropdownMenuItem>
                    </Link>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              <Link 
                to="/business-plan" 
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                About
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center space-x-1 text-foreground hover:text-primary transition-colors py-2">
                  <span className="font-medium">Products</span>
                  <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-80 p-4">
                  <div className="grid gap-2">
                    <Link to="/products/urc-bridge">
                      <DropdownMenuItem className="flex flex-col items-start p-3 cursor-pointer">
                        <div className="font-medium">URC ↔ Rose ↔ Josh AI Bridge</div>
                        <div className="text-sm text-muted-foreground">Stable HTTP bridge with /v2 Universal Translator</div>
                      </DropdownMenuItem>
                    </Link>
                    <Link to="/products/urc-bridge/pricing">
                      <DropdownMenuItem className="flex flex-col items-start p-3 cursor-pointer">
                        <div className="font-medium">Pricing</div>
                        <div className="text-sm text-muted-foreground">Single-Site, Dealer Toolkit, Enterprise</div>
                      </DropdownMenuItem>
                    </Link>
                    <Link to="/products/urc-bridge/download">
                      <DropdownMenuItem className="flex flex-col items-start p-3 cursor-pointer">
                        <div className="font-medium">Download</div>
                        <div className="text-sm text-muted-foreground">Bridge bundle + installer scripts</div>
                      </DropdownMenuItem>
                    </Link>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center space-x-1 text-foreground hover:text-primary transition-colors py-2">
                  <span className="font-medium">Support</span>
                  <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-80 p-4">
                  <div className="grid gap-2">
                    <Link to="/services">
                      <DropdownMenuItem className="flex items-start space-x-3 p-3 cursor-pointer">
                        <HelpCircle className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <div className="font-medium">Help Center</div>
                          <div className="text-sm text-muted-foreground">Get answers to common questions</div>
                        </div>
                      </DropdownMenuItem>
                    </Link>
                    <Link to="/#contact">
                      <DropdownMenuItem className="flex items-start space-x-3 p-3 cursor-pointer">
                        <MessageCircle className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <div className="font-medium">Contact Support</div>
                          <div className="text-sm text-muted-foreground">Speak with our San Antonio experts</div>
                        </div>
                      </DropdownMenuItem>
                    </Link>
                    <Link to="/compliance">
                      <DropdownMenuItem className="flex items-start space-x-3 p-3 cursor-pointer">
                        <HelpCircle className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <div className="font-medium">Security & Compliance</div>
                          <div className="text-sm text-muted-foreground">SOC 2, ISO 27001, GDPR certifications</div>
                        </div>
                      </DropdownMenuItem>
                    </Link>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              <Link 
                to="/investor-white-paper" 
                className="text-primary hover:text-primary/80 transition-colors font-medium"
              >
                Investor 2026
              </Link>

              <a
                href="/app-manual.html"
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                App Manual
              </a>

              <Link
                to="/ios-app"
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                iOS App
              </Link>
            </div>
          </div>

          {/* Right side actions */}
          <div className="hidden xl:flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="text-foreground">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-foreground">
              <Globe className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-foreground">
              <ShoppingCart className="h-4 w-4" />
            </Button>
            <div className="h-6 w-px bg-border"></div>
            <Link
              to="/ios-app"
              className="text-foreground hover:text-primary transition-colors font-medium text-sm"
            >
              iOS App
            </Link>
            <Link to="/auth">
              <Button variant="ghost" size="sm" className="text-foreground">
                My TCL
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="sm">Log in</Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="xl:hidden">
            <Button
              variant="ghost"
              size="sm"
              aria-label={isOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="xl:hidden border-t border-border bg-white">
          <div className="px-4 py-6 space-y-6">
            <div className="space-y-4">
              <Link to="/services" className="block text-lg font-medium text-foreground">Services</Link>
              <Link to="/services" className="block text-lg font-medium text-foreground">Solutions</Link>
              <Link to="/business-plan" className="block text-lg font-medium text-foreground">About</Link>
              <Link to="/products/urc-bridge" className="block text-lg font-medium text-foreground">Products</Link>
              <Link to="#" className="block text-lg font-medium text-foreground">Support</Link>
              <Link to="/investor-white-paper" className="block text-lg font-medium text-primary">Investor 2026</Link>
              <a href="/app-manual.html" className="block text-lg font-medium text-foreground">App Manual</a>
              <Link to="/ios-app" className="block text-lg font-medium text-foreground">iOS App</Link>
            </div>
            <div className="pt-4 border-t border-border space-y-4">
              <Link to="/auth">
                <Button variant="outline" className="w-full">My TCL</Button>
              </Link>
              <Link to="/auth">
                <Button className="w-full">Log in</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default IBMNavigation;
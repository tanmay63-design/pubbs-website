import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Download, FileText, GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ResearchProject = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header />
      <main className="pt-24 md:pt-32">
        {/* Hero Section */}
        <section className="py-12 md:py-20 overflow-hidden bg-gradient-hero animate-fade-up">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-8">
                Research Projects
              </h1>
              <p className="text-card-foreground leading-relaxed">
                Explore our ongoing research projects and academic collaborations in bus transit
                optimization.
              </p>
            </div>
          </div>
        </section>

        {/* PUBBS Transit v1.0 Section */}
        <section className="py-12 md:py-16 overflow-hidden bg-background">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              {/* Header */}
              <div className="mb-8 md:mb-12">
                <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  PUBBS Transit v1.0
                </div>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-4">
                  Service Level Optimization Between Public Bus and Paratransit Services Along a Transport Corridor
                </h2>
                <p className="text-muted-foreground text-lg">
                  Ministry of Housing and Urban Affairs (2015-19)
                </p>
              </div>

              {/* Objectives */}
              <Card className="mb-8 border-l-4 border-l-primary shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <FileText className="h-6 w-6 text-primary" />
                    Project Objectives
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4 text-card-foreground">
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0"></span>
                      <span>Determine the passenger travel demand including a modal split model between public transit and para-transit services.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0"></span>
                      <div>
                        <p className="mb-2">Determine feasible range of service delivery levels for transit services. This essentially has three components:</p>
                        <ul className="ml-6 space-y-2">
                          <li className="flex items-start gap-2">
                            <span className="text-primary">a.</span>
                            <span>To determine the Level of Service ranges for bus transit and para-transit services based on users' perception in the Indian context</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-primary">b.</span>
                            <span>To determine the expected service levels of users across various user groups</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-primary">c.</span>
                            <span>To determine service levels that provides maximum marginal utility to the service providers</span>
                          </li>
                        </ul>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0"></span>
                      <span>Determine the optimal level of service for public bus transport and para-transit (in terms of fleet size, vehicle capacity, headway, etc.) during peak and off-peak hours.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0"></span>
                      <span>Development of a framework for regulation and implementation.</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Masters and PhD Research */}
              <Card className="mb-8 border-l-4 border-l-accent shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <GraduationCap className="h-6 w-6 text-accent" />
                    Masters and PhD Research
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-card-foreground mb-2">
                        <span className="font-semibold">A simulation based optimization for frequency setting and timetable development</span> for a single bus route considering individual passenger journey experience
                      </p>
                      <p className="text-sm text-muted-foreground">PhD thesis, 2020 by Krishanu Santra</p>
                    </div>
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-card-foreground mb-2">
                        <span className="font-semibold">A Framework to Improve Bus Transit Service Quality</span> Considering the Asymmetric Relationship between User Satisfaction and Service Level
                      </p>
                      <p className="text-sm text-muted-foreground">PhD thesis, 2020 by Tiyali Bose</p>
                    </div>
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-card-foreground mb-2">
                        <span className="font-semibold">Service quality assessment for paratransit along a major transit corridor:</span> A case of Kolkata
                      </p>
                      <p className="text-sm text-muted-foreground">MCP thesis project, 2018 by Deepa Sharma</p>
                    </div>
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-card-foreground mb-2">
                        <span className="font-semibold">Integration of Bus transit and para-transit along a network corridor in Kolkata</span>
                      </p>
                      <p className="text-sm text-muted-foreground">MCP thesis project, 2019 by Somnath Bhui</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Handbooks */}
              <Card className="mb-8 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl">Handbooks</CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-3 text-card-foreground list-decimal list-inside">
                    <li>Handbook on Feasible Service Delivery Level Ranges for Bus Transit: Part 1: User perceptive</li>
                    <li>Handbook on Feasible Service Delivery Level Ranges for Bus Transit: Part 2: Operator perceptive</li>
                    <li>Handbook on Para-transit Service Design in Indian Context: Part 1: Operation and Regulation</li>
                    <li>Handbook on Para-transit Service Design in Indian Context: Part 2: Integration</li>
                    <li>Service Level Optimisation between Public Bus and Para-transit Services along a Transport Corridor: Project report (PUBBS Transit v1.0)</li>
                  </ol>
                </CardContent>
              </Card>

              {/* Download Button */}
              <div className="flex justify-center">
                <Button size="lg" className="flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  Download Report
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* PUBBS Transit v2.0 Section */}
        <section className="py-12 md:py-16 overflow-hidden bg-gradient-hero">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              {/* Header */}
              <div className="mb-8 md:mb-12">
                <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  PUBBS Transit v2.0
                </div>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-4">
                  An Intelligent Urban Bus Transit Dispatch, Control and Surveillance System using Artificial Intelligence and User Perception
                </h2>
                <p className="text-muted-foreground text-lg">
                  Ministry of Housing and Urban Affairs (2019-2023)
                </p>
              </div>

              {/* Project Description */}
              <Card className="mb-8 border-l-4 border-l-primary shadow-lg">
                <CardContent className="pt-6">
                  <p className="text-card-foreground mb-6 text-lg">
                    This project aims to develop a fully automated bus dispatch, control and surveillance system using artificial intelligence by integrating predicted passenger demand, passenger expectations, operator's resources and historical data collected using ETM and AVL systems and through primary surveys.
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="font-bold text-primary">i.</span>
                      <p className="text-card-foreground">Collection and storage of GPS location data from bus tracking systems, electronic ticketing data of different routes and other relevant data.</p>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="font-bold text-primary">ii.</span>
                      <div className="flex-1">
                        <p className="text-card-foreground mb-3">Development of algorithms and software for predicting:</p>
                        <div className="ml-6 space-y-3">
                          <div>
                            <p className="font-semibold text-card-foreground mb-2">a. Future transit passenger travel demand for bus routes (Passenger arrival rate at bus stops, Passenger O-D at each bus stop)</p>
                            <ul className="ml-6 space-y-1 text-card-foreground">
                              <li className="flex items-start gap-2">
                                <span className="text-primary">•</span>
                                <span>Long term transit passenger travel demand</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-primary">•</span>
                                <span>Short term transit passenger travel demand variation</span>
                              </li>
                            </ul>
                          </div>
                          <div>
                            <p className="text-card-foreground">
                              <span className="font-semibold">b.</span> Expected bus arrival times at bus stops at different times of the day (Using historical data, real time data on bus location, expected passenger boarding alighting count at bus stops and other information).
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="font-bold text-primary">iii.</span>
                      <p className="text-card-foreground">Development of models for determining route wise service schedule (frequency and stop wise timetable), bus schedules and crew requirement during service hours for bus operations</p>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="font-bold text-primary">iv.</span>
                      <p className="text-card-foreground">Development of algorithms and service strategies for automated bus dispatch, control and surveillance system considering disruptions in normal service and other exogenous factors</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Masters and PhD Research */}
              <Card className="mb-8 border-l-4 border-l-accent shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <GraduationCap className="h-6 w-6 text-accent" />
                    Masters and PhD Research
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-background rounded-lg border border-border">
                      <p className="text-card-foreground mb-2">
                        <span className="font-semibold">Electric bus planning and scheduling operation along a single transit corridor in Indian Context</span>
                      </p>
                      <p className="text-sm text-muted-foreground">MCP thesis project, 2023 by Reema Rani Sahoo</p>
                    </div>
                    <div className="p-4 bg-background rounded-lg border border-border">
                      <p className="text-card-foreground mb-2">
                        <span className="font-semibold">A framework for determining charging infrastructure at E bus depot and terminals:</span> A case of Delhi
                      </p>
                      <p className="text-sm text-muted-foreground">MCP thesis project, 2023 by Shikha Gupta</p>
                    </div>
                    <div className="p-4 bg-background rounded-lg border border-border">
                      <p className="text-card-foreground mb-2">
                        <span className="font-semibold">Intelligent Urban Bus Transit Dispatch, Control & Surveillance System":</span> Application at PMPML, Pune
                      </p>
                      <p className="text-sm text-muted-foreground">2023 by Pankaj Shivaji Pathare</p>
                    </div>
                    <div className="p-4 bg-background rounded-lg border border-border">
                      <p className="text-card-foreground mb-2">
                        <span className="font-semibold">A Daily Activity-Travel Simulator for India</span> Incorporating Multiday and Spatio-Temporal Interdependencies
                      </p>
                      <p className="text-sm text-muted-foreground">PhD thesis, 2023 by Suchismita Nayak</p>
                    </div>
                    <div className="p-4 bg-background rounded-lg border border-border">
                      <p className="text-card-foreground mb-2">
                        <span className="font-semibold">Dynamic dispatch and control strategies for bus transit operations in an urban corridor in Indian Context:</span> a case of Kolkata public transit system
                      </p>
                      <p className="text-sm text-muted-foreground">2022 by Geethanjali J.</p>
                    </div>
                    <div className="p-4 bg-background rounded-lg border border-border">
                      <p className="text-card-foreground mb-2">
                        <span className="font-semibold">Determining the bus arrival information using automatic vehicle location system data:</span> a case of Kolkata public transit system
                      </p>
                      <p className="text-sm text-muted-foreground">MCP thesis project, 2021 by Pranav Vasantrao Kadoo</p>
                    </div>
                    <div className="p-4 bg-background rounded-lg border border-border">
                      <p className="text-card-foreground mb-2">
                        <span className="font-semibold">Designing bus transit using intelligent transport system for Greater Raipur region</span>
                      </p>
                      <p className="text-sm text-muted-foreground">MCP thesis project, 2021 by Ashish Jaiswal</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Download Button */}
              <div className="flex justify-center">
                <Button size="lg" className="flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  Download Report
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ResearchProject;

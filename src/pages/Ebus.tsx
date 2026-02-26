import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Ebus = () => {
    return (
        <div className="min-h-screen overflow-x-hidden bg-background">
            <Header />
            <main className="flex flex-col items-center justify-center min-h-[80vh] px-4 md:px-6 lg:px-8 pt-24 md:pt-32">
                <div className="text-center mb-8 md:mb-12 max-w-4xl mx-auto">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 md:mb-8 bg-gradient-primary bg-clip-text text-transparent leading-tight">
                        Coming Soon
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-muted-foreground px-4 leading-relaxed">
                        eBus Solutions - The Future of Electric Public Transportation
                    </p>
                </div>

                {/* Bus and Road Illustration */}
                <div className="w-full max-w-4xl">
                    <svg
                        viewBox="0 0 800 400"
                        className="w-full h-auto"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {/* Road */}
                        <g>
                            {/* Road surface */}
                            <rect x="0" y="280" width="800" height="120" fill="hsl(0, 0%, 30%)" />

                            {/* Road markings - dashed white lines */}
                            <rect x="50" y="335" width="60" height="8" fill="hsl(0, 0%, 95%)" rx="2" />
                            <rect x="150" y="335" width="60" height="8" fill="hsl(0, 0%, 95%)" rx="2" />
                            <rect x="250" y="335" width="60" height="8" fill="hsl(0, 0%, 95%)" rx="2" />
                            <rect x="350" y="335" width="60" height="8" fill="hsl(0, 0%, 95%)" rx="2" />
                            <rect x="450" y="335" width="60" height="8" fill="hsl(0, 0%, 95%)" rx="2" />
                            <rect x="550" y="335" width="60" height="8" fill="hsl(0, 0%, 95%)" rx="2" />
                            <rect x="650" y="335" width="60" height="8" fill="hsl(0, 0%, 95%)" rx="2" />
                            <rect x="750" y="335" width="60" height="8" fill="hsl(0, 0%, 95%)" rx="2" />
                        </g>

                        {/* Electric Bus */}
                        <g transform="translate(300, 160)">
                            {/* Bus body - main */}
                            <rect x="0" y="40" width="200" height="90" rx="8" fill="hsl(207, 88%, 50%)" />

                            {/* Bus roof */}
                            <rect x="10" y="30" width="180" height="15" rx="6" fill="hsl(207, 100%, 26%)" />

                            {/* Windows */}
                            <rect x="15" y="50" width="35" height="30" rx="4" fill="hsl(207, 100%, 94%)" opacity="0.9" />
                            <rect x="55" y="50" width="35" height="30" rx="4" fill="hsl(207, 100%, 94%)" opacity="0.9" />
                            <rect x="95" y="50" width="35" height="30" rx="4" fill="hsl(207, 100%, 94%)" opacity="0.9" />
                            <rect x="135" y="50" width="35" height="30" rx="4" fill="hsl(207, 100%, 94%)" opacity="0.9" />
                            <rect x="175" y="50" width="15" height="30" rx="4" fill="hsl(207, 100%, 94%)" opacity="0.9" />

                            {/* Front windshield */}
                            <path d="M 190 60 L 200 60 L 200 85 L 190 85 Z" fill="hsl(207, 100%, 94%)" opacity="0.9" />

                            {/* Headlights */}
                            <circle cx="195" cy="95" r="6" fill="hsl(50, 100%, 70%)" opacity="0.8" />
                            <circle cx="195" cy="110" r="6" fill="hsl(0, 84%, 60%)" opacity="0.6" />

                            {/* Door */}
                            <rect x="25" y="90" width="30" height="35" rx="3" fill="hsl(207, 95%, 19%)" />
                            <line x1="40" y1="95" x2="40" y2="120" stroke="hsl(207, 100%, 94%)" strokeWidth="1" opacity="0.5" />

                            {/* Wheels */}
                            <g>
                                {/* Front wheel */}
                                <circle cx="50" cy="130" r="18" fill="hsl(0, 0%, 20%)" />
                                <circle cx="50" cy="130" r="12" fill="hsl(0, 0%, 40%)" />
                                <circle cx="50" cy="130" r="6" fill="hsl(0, 0%, 60%)" />

                                {/* Back wheel */}
                                <circle cx="150" cy="130" r="18" fill="hsl(0, 0%, 20%)" />
                                <circle cx="150" cy="130" r="12" fill="hsl(0, 0%, 40%)" />
                                <circle cx="150" cy="130" r="6" fill="hsl(0, 0%, 60%)" />
                            </g>

                            {/* Electric symbol on side */}
                            <g transform="translate(110, 90)">
                                <path
                                    d="M 15 5 L 5 15 L 12 15 L 8 25 L 18 12 L 11 12 Z"
                                    fill="hsl(50, 100%, 70%)"
                                    stroke="hsl(207, 95%, 19%)"
                                    strokeWidth="1"
                                />
                            </g>

                            {/* Side mirrors */}
                            <rect x="-3" y="55" width="3" height="8" rx="1" fill="hsl(207, 95%, 19%)" />
                            <rect x="200" y="65" width="5" height="8" rx="1" fill="hsl(207, 95%, 19%)" />

                            {/* Charging port indicator */}
                            <circle cx="180" cy="100" r="8" fill="hsl(207, 100%, 94%)" opacity="0.9" />
                            <circle cx="180" cy="100" r="4" fill="hsl(120, 60%, 50%)" />
                        </g>

                        {/* Motion lines to show movement */}
                        <g opacity="0.3">
                            <line x1="200" y1="200" x2="250" y2="200" stroke="hsl(207, 88%, 50%)" strokeWidth="3" strokeLinecap="round" />
                            <line x1="220" y1="220" x2="260" y2="220" stroke="hsl(207, 88%, 50%)" strokeWidth="3" strokeLinecap="round" />
                            <line x1="190" y1="240" x2="240" y2="240" stroke="hsl(207, 88%, 50%)" strokeWidth="2" strokeLinecap="round" />
                        </g>

                        {/* Decorative elements - trees/buildings in background */}
                        <g opacity="0.2">
                            {/* Trees */}
                            <circle cx="100" cy="220" r="25" fill="hsl(120, 40%, 40%)" />
                            <rect x="95" y="220" width="10" height="60" fill="hsl(30, 30%, 30%)" />

                            <circle cx="650" cy="200" r="35" fill="hsl(120, 40%, 40%)" />
                            <rect x="643" y="200" width="14" height="80" fill="hsl(30, 30%, 30%)" />

                            {/* Buildings */}
                            <rect x="700" y="150" width="60" height="130" fill="hsl(207, 20%, 60%)" />
                            <rect x="710" y="160" width="12" height="15" fill="hsl(207, 100%, 94%)" />
                            <rect x="730" y="160" width="12" height="15" fill="hsl(207, 100%, 94%)" />
                            <rect x="710" y="185" width="12" height="15" fill="hsl(207, 100%, 94%)" />
                            <rect x="730" y="185" width="12" height="15" fill="hsl(207, 100%, 94%)" />
                            <rect x="710" y="210" width="12" height="15" fill="hsl(207, 100%, 94%)" />
                            <rect x="730" y="210" width="12" height="15" fill="hsl(207, 100%, 94%)" />
                        </g>
                    </svg>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Ebus;

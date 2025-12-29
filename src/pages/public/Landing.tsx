import { Button } from '../../components/common/Button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Landing() {
    return (
        <div className="flex flex-col items-center justify-center py-20 text-center">
            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight">
                Modern Graveyard Management <br />
                <span className="text-blue-600">Simplified.</span>
            </h1>
            <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto">
                Efficiently manage graves, plot reservations, and records with our comprehensive digital solution.
            </p>
            <div className="mt-8 flex gap-4">
                <Button size="lg" asChild>
                    <Link to="/graves">
                        Find a Grave <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                    <Link to="/contact">Contact Support</Link>
                </Button>
            </div>

            {/* Feature Grid Mockup */}
            <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-3 w-full max-w-5xl">
                <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
                    <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                        <span className="text-blue-600 text-xl font-bold">1</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">Digital Mapping</h3>
                    <p className="mt-2 text-slate-500">View and reserve plots on an interactive map.</p>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
                    <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                        <span className="text-blue-600 text-xl font-bold">2</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">easy Booking</h3>
                    <p className="mt-2 text-slate-500">Secure online reservation process for users.</p>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
                    <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                        <span className="text-blue-600 text-xl font-bold">3</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">Record Keeping</h3>
                    <p className="mt-2 text-slate-500">Digital archives for deceased records.</p>
                </div>
            </div>
        </div>
    );
}

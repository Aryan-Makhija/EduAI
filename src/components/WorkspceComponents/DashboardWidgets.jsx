
import {
    BrainCircuit,
    BookOpen,
    Lightbulb,
    Sparkles,
    GraduationCap,
    Target
} from "lucide-react";

const DashboardWidgets = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            {/* Widget 1 */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white shrink-0 shadow-md shadow-indigo-500/20">
                    <BrainCircuit className="w-6 h-6" />
                </div>

                <div className="flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-500">
                        Learning Mindset
                    </span>

                    <h3 className="text-lg font-black text-slate-900 mt-1">
                        Stay Curious
                    </h3>

                    <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                        Every expert was once a beginner. Keep exploring,
                        asking questions, and discovering something new every day.
                    </p>
                </div>
            </div>

            {/* Widget 2 */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shrink-0 shadow-md shadow-emerald-500/20">
                    <Target className="w-6 h-6" />
                </div>

                <div className="flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                        Daily Reminder
                    </span>

                    <h3 className="text-lg font-black text-slate-900 mt-1">
                        Consistency Matters
                    </h3>

                    <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                        You don't need to learn everything in one day.
                        Focus on small steps and make progress at your own pace.
                    </p>
                </div>
            </div>

            {/* Widget 3 */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white shrink-0 shadow-md shadow-orange-500/20">
                    <Lightbulb className="w-6 h-6" />
                </div>

                <div className="flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                        Learning Tip
                    </span>

                    <h3 className="text-lg font-black text-slate-900 mt-1">
                        Learn by Doing
                    </h3>

                    <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                        Don't just read and watch. Practice what you learn,
                        experiment with ideas, and apply your knowledge.
                    </p>
                </div>
            </div>

        </div>
    );
};

export default DashboardWidgets;

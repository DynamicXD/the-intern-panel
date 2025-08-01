import { useState, useEffect } from 'react';
import { TrophyIcon, FireIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import Navbar from './Navbar';

const Leaderboard = ({ setCurrentPage }) => {
    const [leaderboardData, setLeaderboardData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API call
        setTimeout(() => {
            setLeaderboardData([
                { id: 1, name: "Priya Patel", donations: 1558250, rank: 1, change: 0, avatar: "PP" },
                { id: 2, name: "Rohan Gupta", donations: 1346600, rank: 2, change: 1, avatar: "RG" },
                { id: 3, name: "Dinesh Karthic", donations: 1068250, rank: 3, change: -1, avatar: "DK" },
                { id: 4, name: "Ananya Singh", donations: 947800, rank: 4, change: 2, avatar: "AS" },
                { id: 5, name: "Vikram Nair", donations: 909750, rank: 5, change: -1, avatar: "VN" },
                { id: 6, name: "Sneha Reddy", donations: 814800, rank: 6, change: 0, avatar: "SR" },
                { id: 7, name: "Karthik Iyer", donations: 714800, rank: 7, change: 1, avatar: "KI" },
                { id: 8, name: "Rhea Kapoor", donations: 602750, rank: 8, change: -2, avatar: "RK" }
            ]);
            setLoading(false);
        }, 800);
    }, []);


    const getRankIcon = (rank) => {
        switch (rank) {
            case 1:
                return <TrophyIcon className="h-6 w-6 text-yellow-500" />;
            case 2:
                return <TrophyIcon className="h-6 w-6 text-gray-400" />;
            case 3:
                return <TrophyIcon className="h-6 w-6 text-amber-600" />;
            default:
                return <span className="text-lg font-bold text-gray-600">#{rank}</span>;
        }
    };

    const getChangeIcon = (change) => {
        if (change > 0) {
            return <ChevronUpIcon className="h-4 w-4 text-green-500" />;
        } else if (change < 0) {
            return <ChevronUpIcon className="h-4 w-4 text-red-500 transform rotate-180" />;
        }
        return <span className="text-gray-400 text-xs">-</span>;
    };

    if (loading) {
        return (
            <div className="min-h-screen">
                <Navbar setCurrentPage={setCurrentPage} currentPage="leaderboard" />
                <div className="flex items-center justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <Navbar setCurrentPage={setCurrentPage} currentPage="leaderboard" />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center mb-4">
                        <FireIcon className="h-8 w-8 text-orange-500 mr-2" />
                        <h1 className="text-3xl font-bold text-gray-900">Intern Leaderboard</h1>
                    </div>
                    <p className="text-gray-600">See how you stack up against other interns!</p>
                </div>

                {/* Top 3 Podium */}
                <div className="mb-8">
                    <div className="flex items-end justify-center space-x-4 mb-6">
                        {/* 2nd Place */}
                        {leaderboardData[1] && (
                            <div className="text-center">
                                <div className="bg-gradient-to-r from-gray-300 to-gray-400 rounded-full w-16 h-16 flex items-center justify-center text-white font-bold text-lg mb-2 mx-auto">
                                    {leaderboardData[1].avatar}
                                </div>
                                <div className="bg-gray-200 rounded-lg p-4 h-24 flex flex-col justify-end">
                                    <p className="font-bold text-sm">{leaderboardData[1].name}</p>
                                    <p className="text-xs text-gray-600">₹{leaderboardData[1].donations.toLocaleString('en-IN')}</p>
                                </div>
                                <div className="text-2xl font-bold text-gray-400 mt-2">2</div>
                            </div>
                        )}

                        {/* 1st Place */}
                        {leaderboardData[0] && (
                            <div className="text-center">
                                <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full w-20 h-20 flex items-center justify-center text-white font-bold text-xl mb-2 mx-auto relative">
                                    {leaderboardData[0].avatar}
                                    <div className="absolute -top-2 -right-2 bg-yellow-500 rounded-full p-1">
                                        <TrophyIcon className="h-4 w-4 text-white" />
                                    </div>
                                </div>
                                <div className="bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-lg p-4 h-32 flex flex-col justify-end">
                                    <p className="font-bold">{leaderboardData[0].name}</p>
                                    <p className="text-sm text-gray-700">₹{leaderboardData[0].donations.toLocaleString('en-IN')}</p>
                                </div>
                                <div className="text-3xl font-bold text-yellow-500 mt-2">1</div>
                            </div>
                        )}

                        {/* 3rd Place */}
                        {leaderboardData[2] && (
                            <div className="text-center">
                                <div className="bg-gradient-to-r from-amber-600 to-amber-700 rounded-full w-16 h-16 flex items-center justify-center text-white font-bold text-lg mb-2 mx-auto">
                                    {leaderboardData[2].avatar}
                                </div>
                                <div className="bg-amber-100 rounded-lg p-4 h-20 flex flex-col justify-end">
                                    <p className="font-bold text-sm">{leaderboardData[2].name}</p>
                                    <p className="text-xs text-gray-600">₹{leaderboardData[2].donations.toLocaleString('en-IN')}</p>
                                </div>
                                <div className="text-2xl font-bold text-amber-600 mt-2">3</div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Full Leaderboard */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                        <h2 className="text-lg font-bold text-gray-900">Full Rankings</h2>
                    </div>
                    <div className="divide-y divide-gray-200">
                        {leaderboardData.map((intern, index) => (
                            <div
                                key={intern.id}
                                className={`px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors duration-200 ${intern.name === "Alex Johnson" ? "bg-indigo-50 border-l-4 border-indigo-500" : ""
                                    }`}
                            >
                                <div className="flex items-center space-x-4">
                                    <div className="flex-shrink-0 w-8 flex justify-center">
                                        {getRankIcon(intern.rank)}
                                    </div>
                                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full w-12 h-12 flex items-center justify-center text-white font-bold">
                                        {intern.avatar}
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 flex items-center">
                                            {intern.name}
                                            {intern.name === "Dinesh Karthic" && (
                                                <span className="ml-2 bg-indigo-100 text-indigo-800 text-xs font-medium px-2 py-1 rounded-full">
                                                    You
                                                </span>
                                            )}

                                        </p>
                                        <p className="text-sm text-gray-500">₹{intern.donations.toLocaleString('en-IN')} raised</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                    {getChangeIcon(intern.change)}
                                    <span className="text-sm text-gray-500">
                                        {intern.change !== 0 && Math.abs(intern.change)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Leaderboard;

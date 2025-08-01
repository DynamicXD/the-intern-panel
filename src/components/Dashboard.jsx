import { useState, useEffect } from 'react';
import {
    TrophyIcon,
    CurrencyDollarIcon,
    ShareIcon,
    ChartBarIcon,
    GiftIcon,
    StarIcon
} from '@heroicons/react/24/outline';
import Navbar from './Navbar';

const Dashboard = ({ setCurrentPage }) => {
    const [internData, setInternData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API call
        setTimeout(() => {
            setInternData({
                name: "Dinesh Karthic",
                referralCode: "dineshkarthic1135",
                totalDonations: 1068250,
                rank: 3,
                donationsThisMonth: 266000
            });
            setLoading(false);
        }, 1000);
    }, []);

    const rewards = [
        {
            id: 1,
            title: "Rising Star",
            description: "Reached ₹4,15,000 in donations",
            unlocked: true,
            icon: StarIcon,
            color: "from-yellow-400 to-orange-500"
        },
        {
            id: 2,
            title: "Team Player",
            description: "Referred 10+ people",
            unlocked: true,
            icon: ShareIcon,
            color: "from-green-400 to-blue-500"
        },
        {
            id: 3,
            title: "Top Performer",
            description: "Reach ₹12,45,000 in donations",
            unlocked: false,
            icon: TrophyIcon,
            color: "from-purple-400 to-pink-500"
        },
        {
            id: 4,
            title: "Champion",
            description: "Reach ₹20,75,000 in donations",
            unlocked: false,
            icon: GiftIcon,
            color: "from-red-400 to-yellow-500"
        }
    ];

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <Navbar setCurrentPage={setCurrentPage} currentPage="dashboard" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Welcome Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Welcome back, <span className="text-indigo-600">{internData.name}</span>! 🚀
                    </h1>

                    <p className="mt-2 text-gray-600">Here's your impact dashboard</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <CurrencyDollarIcon className="h-8 w-8 text-blue-600" />
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Total Donations</p>
                                <p className="text-2xl font-bold text-gray-900">₹{internData.totalDonations.toLocaleString('en-IN')}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <ChartBarIcon className="h-8 w-8 text-green-600" />
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">This Month</p>
                                <p className="text-2xl font-bold text-gray-900">₹{internData.donationsThisMonth.toLocaleString('en-IN')}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-purple-500">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <TrophyIcon className="h-8 w-8 text-purple-600" />
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Current Rank</p>
                                <p className="text-2xl font-bold text-gray-900">#{internData.rank}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-indigo-500">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <ShareIcon className="h-8 w-8 text-indigo-600" />
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Referral Code</p>
                                <p className="text-lg font-bold text-gray-900">{internData.referralCode}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Referral Code Section */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Share Your Referral Code</h2>
                    <div className="bg-gray-50 rounded-lg p-4 flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <ShareIcon className="h-6 w-6 text-indigo-600" />
                            <span className="text-lg font-mono font-bold text-gray-900">{internData.referralCode}</span>
                        </div>
                        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md transition-colors duration-200">
                            Copy Code
                        </button>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">Share this code with friends to earn bonus points!</p>
                </div>

                {/* Rewards Section */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Rewards & Achievements</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {rewards.map((reward) => {
                            const IconComponent = reward.icon;
                            return (
                                <div
                                    key={reward.id}
                                    className={`relative rounded-lg p-4 transition-all duration-200 ${reward.unlocked
                                        ? 'bg-gradient-to-r ' + reward.color + ' text-white shadow-lg transform hover:scale-105'
                                        : 'bg-gray-100 text-gray-500 opacity-75'
                                        }`}
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <IconComponent className={`h-6 w-6 ${reward.unlocked ? 'text-white' : 'text-gray-400'}`} />
                                        {reward.unlocked && (
                                            <div className="bg-white bg-opacity-20 rounded-full p-1">
                                                <StarIcon className="h-4 w-4 text-white" />
                                            </div>
                                        )}
                                    </div>
                                    <h3 className="font-bold text-sm mb-1">{reward.title}</h3>
                                    <p className="text-xs opacity-90">{reward.description}</p>
                                    {!reward.unlocked && (
                                        <div className="absolute inset-0 bg-gray-200 bg-opacity-50 rounded-lg flex items-center justify-center">
                                            <span className="text-gray-600 font-medium text-xs">Locked</span>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

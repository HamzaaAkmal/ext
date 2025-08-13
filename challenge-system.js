// Enhanced Islamic Challenge System with Points and Badges
// This module handles the complete challenge system including daily challenges,
// points calculation, badge unlocking, and streak management

class IslamicChallengeSystem {
    constructor() {
        this.challenges = this.initializeChallenges();
        this.badges = this.initializeBadges();
        this.pointsSystem = this.initializePointsSystem();
        this.currentLanguage = 'en';
    }

    // Initialize all available Islamic challenges
    initializeChallenges() {
        return {
            daily: [
                {
                    id: 'fajr_prayer',
                    type: 'daily',
                    difficulty: 'easy',
                    points: 10,
                    duration: 1,
                    translations: {
                        en: {
                            title: 'Fajr Prayer Challenge',
                            description: 'Wake up for Fajr prayer and maintain your spiritual connection',
                            emoji: '🌅'
                        },
                        ar: {
                            title: 'تحدي صلاة الفجر',
                            description: 'استيقظ لصلاة الفجر وحافظ على اتصالك الروحي',
                            emoji: '🌅'
                        },
                        ur: {
                            title: 'فجر کی نماز کا چیلنج',
                            description: 'فجر کی نماز کے لیے اٹھیں اور اپنا روحانی رشتہ برقرار رکھیں',
                            emoji: '🌅'
                        }
                    }
                },
                {
                    id: 'zero_blocks',
                    type: 'daily',
                    difficulty: 'medium',
                    points: 15,
                    duration: 1,
                    translations: {
                        en: {
                            title: 'Pure Day Challenge',
                            description: 'Complete a full day without any blocked content',
                            emoji: '✨'
                        },
                        ar: {
                            title: 'تحدي اليوم الطاهر',
                            description: 'أكمل يوماً كاملاً دون أي محتوى محظور',
                            emoji: '✨'
                        },
                        ur: {
                            title: 'پاک دن کا چیلنج',
                            description: 'کوئی بھی بلاک شدہ مواد کے بغیر پورا دن مکمل کریں',
                            emoji: '✨'
                        }
                    }
                },
                {
                    id: 'dhikr_100',
                    type: 'daily',
                    difficulty: 'easy',
                    points: 8,
                    duration: 1,
                    translations: {
                        en: {
                            title: 'Dhikr 100 Times',
                            description: 'Recite "SubhanAllah" 100 times today',
                            emoji: '📿'
                        },
                        ar: {
                            title: 'الذكر ١٠٠ مرة',
                            description: 'اذكر "سبحان الله" ١٠٠ مرة اليوم',
                            emoji: '📿'
                        },
                        ur: {
                            title: '100 بار ذکر',
                            description: 'آج "سبحان اللہ" 100 بار پڑھیں',
                            emoji: '📿'
                        }
                    }
                },
                {
                    id: 'quran_reading',
                    type: 'daily',
                    difficulty: 'medium',
                    points: 12,
                    duration: 1,
                    translations: {
                        en: {
                            title: 'Quran Reading',
                            description: 'Read at least one page of the Holy Quran',
                            emoji: '📖'
                        },
                        ar: {
                            title: 'قراءة القرآن',
                            description: 'اقرأ صفحة واحدة على الأقل من القرآن الكريم',
                            emoji: '📖'
                        },
                        ur: {
                            title: 'قرآن پاک کی تلاوت',
                            description: 'قرآن پاک کا کم از کم ایک صفحہ پڑھیں',
                            emoji: '📖'
                        }
                    }
                }
            ],
            weekly: [
                {
                    id: 'seven_day_streak',
                    type: 'weekly',
                    difficulty: 'hard',
                    points: 50,
                    duration: 7,
                    translations: {
                        en: {
                            title: '7-Day Protection Streak',
                            description: 'Maintain protection for 7 consecutive days',
                            emoji: '🔥'
                        },
                        ar: {
                            title: 'تتابع الحماية لـ ٧ أيام',
                            description: 'حافظ على الحماية لـ ٧ أيام متتالية',
                            emoji: '🔥'
                        },
                        ur: {
                            title: '7 دن کی تحفظ کی لکیر',
                            description: '7 مسلسل دنوں تک تحفظ برقرار رکھیں',
                            emoji: '🔥'
                        }
                    }
                },
                {
                    id: 'five_prayers_week',
                    type: 'weekly',
                    difficulty: 'pro',
                    points: 70,
                    duration: 7,
                    translations: {
                        en: {
                            title: 'Five Daily Prayers',
                            description: 'Pray all five daily prayers for a week',
                            emoji: '🕌'
                        },
                        ar: {
                            title: 'الصلوات الخمس اليومية',
                            description: 'صل الصلوات الخمس اليومية لمدة أسبوع',
                            emoji: '🕌'
                        },
                        ur: {
                            title: 'پانچ وقت کی نماز',
                            description: 'ایک ہفتے تک پانچوں وقت کی نماز پڑھیں',
                            emoji: '🕌'
                        }
                    }
                }
            ],
            monthly: [
                {
                    id: 'thirty_day_master',
                    type: 'monthly',
                    difficulty: 'master',
                    points: 200,
                    duration: 30,
                    translations: {
                        en: {
                            title: '30-Day Master Challenge',
                            description: 'Complete 30 days of spiritual discipline',
                            emoji: '👑'
                        },
                        ar: {
                            title: 'تحدي الماستر لـ ٣٠ يوماً',
                            description: 'أكمل ٣٠ يوماً من الانضباط الروحي',
                            emoji: '👑'
                        },
                        ur: {
                            title: '30 دن کا ماسٹر چیلنج',
                            description: '30 دن کی روحانی نظم و ضبط مکمل کریں',
                            emoji: '👑'
                        }
                    }
                }
            ]
        };
    }

    // Initialize Islamic-themed badges
    initializeBadges() {
        return [
            {
                id: 'first_step',
                name: {
                    en: 'First Step',
                    ar: 'الخطوة الأولى',
                    ur: 'پہلا قدم'
                },
                description: {
                    en: 'Complete your first challenge',
                    ar: 'أكمل تحديك الأول',
                    ur: 'اپنا پہلا چیلنج مکمل کریں'
                },
                emoji: '🌱',
                requirement: { type: 'challenges_completed', value: 1 },
                points: 5,
                difficulty: 'easy'
            },
            {
                id: 'steadfast',
                name: {
                    en: 'Steadfast (Sabir)',
                    ar: 'الصابر',
                    ur: 'صابر'
                },
                description: {
                    en: 'Maintain a 3-day streak',
                    ar: 'حافظ على تتابع ٣ أيام',
                    ur: '3 دن کی لکیر برقرار رکھیں'
                },
                emoji: '🛡️',
                requirement: { type: 'streak', value: 3 },
                points: 15,
                difficulty: 'easy'
            },
            {
                id: 'guardian',
                name: {
                    en: 'Guardian (Hafiz)',
                    ar: 'الحافظ',
                    ur: 'حافظ'
                },
                description: {
                    en: 'Achieve 7-day protection streak',
                    ar: 'حقق تتابع حماية لـ ٧ أيام',
                    ur: '7 دن کی تحفظ کی لکیر حاصل کریں'
                },
                emoji: '🔒',
                requirement: { type: 'streak', value: 7 },
                points: 30,
                difficulty: 'medium'
            },
            {
                id: 'devoted',
                name: {
                    en: 'Devoted (Mukhlis)',
                    ar: 'المخلص',
                    ur: 'مخلص'
                },
                description: {
                    en: 'Complete 5 challenges',
                    ar: 'أكمل ٥ تحديات',
                    ur: '5 چیلنجز مکمل کریں'
                },
                emoji: '💎',
                requirement: { type: 'challenges_completed', value: 5 },
                points: 25,
                difficulty: 'medium'
            },
            {
                id: 'disciplined',
                name: {
                    en: 'Disciplined (Munazzam)',
                    ar: 'المنظم',
                    ur: 'منظم'
                },
                description: {
                    en: 'Maintain 15-day streak',
                    ar: 'حافظ على تتابع ١٥ يوماً',
                    ur: '15 دن کی لکیر برقرار رکھیں'
                },
                emoji: '⚡',
                requirement: { type: 'streak', value: 15 },
                points: 50,
                difficulty: 'hard'
            },
            {
                id: 'champion',
                name: {
                    en: 'Champion (Batal)',
                    ar: 'البطل',
                    ur: 'بطل'
                },
                description: {
                    en: 'Complete 10 challenges',
                    ar: 'أكمل ١٠ تحديات',
                    ur: '10 چیلنجز مکمل کریں'
                },
                emoji: '🏆',
                requirement: { type: 'challenges_completed', value: 10 },
                points: 75,
                difficulty: 'hard'
            },
            {
                id: 'pure_soul',
                name: {
                    en: 'Pure Soul (Nafs Zakiyya)',
                    ar: 'النفس الزكية',
                    ur: 'نفس زکیہ'
                },
                description: {
                    en: 'Achieve 30-day streak',
                    ar: 'حقق تتابع ٣٠ يوماً',
                    ur: '30 دن کی لکیر حاصل کریں'
                },
                emoji: '🌟',
                requirement: { type: 'streak', value: 30 },
                points: 100,
                difficulty: 'pro'
            },
            {
                id: 'spiritual_warrior',
                name: {
                    en: 'Spiritual Warrior (Mujahid)',
                    ar: 'المجاهد',
                    ur: 'مجاہد'
                },
                description: {
                    en: 'Earn 500 total points',
                    ar: 'احصل على ٥٠٠ نقطة إجمالية',
                    ur: 'کل 500 پوائنٹس حاصل کریں'
                },
                emoji: '⚔️',
                requirement: { type: 'total_points', value: 500 },
                points: 50,
                difficulty: 'pro'
            },
            {
                id: 'master_of_self',
                name: {
                    en: 'Master of Self (Malik an-Nafs)',
                    ar: 'مالك النفس',
                    ur: 'مالک النفس'
                },
                description: {
                    en: 'Complete 20 challenges',
                    ar: 'أكمل ٢٠ تحدياً',
                    ur: '20 چیلنجز مکمل کریں'
                },
                emoji: '👑',
                requirement: { type: 'challenges_completed', value: 20 },
                points: 150,
                difficulty: 'master'
            },
            {
                id: 'enlightened',
                name: {
                    en: 'Enlightened (Munawwar)',
                    ar: 'المنور',
                    ur: 'منور'
                },
                description: {
                    en: 'Achieve 60-day streak',
                    ar: 'حقق تتابع ٦٠ يوماً',
                    ur: '60 دن کی لکیر حاصل کریں'
                },
                emoji: '✨',
                requirement: { type: 'streak', value: 60 },
                points: 200,
                difficulty: 'master'
            }
        ];
    }

    // Initialize points system configuration
    initializePointsSystem() {
        return {
            dailyChallenge: 10,
            weeklyChallenge: 50,
            monthlyChallenge: 200,
            streakBonus: {
                3: 5,
                7: 15,
                15: 30,
                30: 100,
                60: 200
            },
            blockPenalty: -2, // Points lost for each block
            perfectDay: 20 // Bonus for zero blocks in a day
        };
    }

    // Get current active challenge
    async getCurrentChallenge() {
        try {
            const data = await chrome.storage.local.get(['currentChallenge', 'challengeProgress']);
            return {
                challenge: data.currentChallenge || null,
                progress: data.challengeProgress || {}
            };
        } catch (error) {
            console.error('Error getting current challenge:', error);
            return { challenge: null, progress: {} };
        }
    }

    // Set a new challenge as active
    async setCurrentChallenge(challengeId) {
        try {
            // Check if user can start a challenge today
            const { canStart, reason } = await this.canStartChallengeToday();
            if (!canStart) {
                let errorMessage = 'Cannot start challenge today';
                if (reason === 'active_challenge_exists') {
                    errorMessage = 'You already have an active challenge. Complete it first.';
                } else if (reason === 'already_started_today') {
                    errorMessage = 'You can only start one challenge per day. Try again tomorrow.';
                }
                throw new Error(errorMessage);
            }

            const challenge = this.findChallengeById(challengeId);
            if (!challenge) {
                throw new Error('Challenge not found');
            }

            const today = new Date().toISOString().split('T')[0];
            const challengeData = {
                id: challengeId,
                startDate: new Date().toISOString(),
                progress: 0,
                completed: false,
                type: challenge.type
            };

            await chrome.storage.local.set({
                currentChallenge: challengeData,
                challengeProgress: {},
                lastChallengeStartDate: today
            });

            return challengeData;
        } catch (error) {
            console.error('Error setting current challenge:', error);
            throw error;
        }
    }

    // Mark daily progress for current challenge
    async markDailyProgress() {
        try {
            const { challenge, progress } = await this.getCurrentChallenge();
            if (!challenge) {
                throw new Error('No active challenge found');
            }

            const today = new Date().toISOString().split('T')[0];
            
            // Check if progress already marked for today
            if (progress[today]) {
                throw new Error('Progress already marked for today');
            }
            
            const updatedProgress = { ...progress, [today]: true };
            
            const completedDays = Object.keys(updatedProgress).length;
            const challengeData = this.findChallengeById(challenge.id);

            if (completedDays >= challengeData.duration) {
                // Challenge completed
                const result = await this.completeChallenge(challenge.id);
                return { 
                    completed: true, 
                    totalDays: completedDays, 
                    points: result.points,
                    newBadges: result.newBadges
                };
            } else {
                // Update progress
                challenge.progress = completedDays;
                await chrome.storage.local.set({
                    currentChallenge: challenge,
                    challengeProgress: updatedProgress
                });
                return { completed: false, totalDays: completedDays };
            }
        } catch (error) {
            console.error('Error marking daily progress:', error);
            throw error;
        }
    }

    // Complete a challenge and award points
    async completeChallenge(challengeId) {
        try {
            const challenge = this.findChallengeById(challengeId);
            if (!challenge) {
                console.error(`Challenge with ID ${challengeId} not found`);
                return 0;
            }

            console.log(`Completing challenge: ${challengeId} - ${challenge.translations.en.title}`);

            // Get current stats
            const data = await chrome.storage.local.get(['challengeStats', 'userStats']);
            const challengeStats = data.challengeStats || {
                totalCompleted: 0,
                totalPoints: 0,
                currentStreak: 0,
                longestStreak: 0
            };
            const userStats = data.userStats || {
                totalPoints: 0,
                challengesCompleted: 0,
                protectionStreak: 0
            };

            console.log('Stats before completion:', { challengeStats, userStats });

            // Update stats
            challengeStats.totalCompleted = (challengeStats.totalCompleted || 0) + 1;
            challengeStats.totalPoints = (challengeStats.totalPoints || 0) + challenge.points;
            challengeStats.currentStreak = (challengeStats.currentStreak || 0) + 1;
            challengeStats.longestStreak = Math.max(
                challengeStats.longestStreak || 0, 
                challengeStats.currentStreak
            );

            userStats.totalPoints = (userStats.totalPoints || 0) + challenge.points;
            userStats.challengesCompleted = (userStats.challengesCompleted || 0) + 1;

            console.log('Stats after completion:', { challengeStats, userStats });

            // Save updated stats
            await chrome.storage.local.set({
                challengeStats,
                userStats,
                currentChallenge: null,
                challengeProgress: {}
            });

            console.log('Stats saved to storage, now checking for badges...');

            // Check for new badges
            const newBadges = await this.checkAndUnlockBadges();
            
            console.log(`Badge check complete. Found ${newBadges.length} new badges.`);

            return {
                points: challenge.points,
                newBadges: newBadges
            };
        } catch (error) {
            console.error('Error completing challenge:', error);
            return 0;
        }
    }

    // Check and unlock new badges
    async checkAndUnlockBadges() {
        try {
            const data = await chrome.storage.local.get(['badgesData', 'userStats', 'challengeStats']);
            const badgesData = data.badgesData || {};
            const userStats = data.userStats || {};
            const challengeStats = data.challengeStats || {};

            console.log('Checking badges with stats:', { userStats, challengeStats, badgesData });

            const newBadges = [];

            for (const badge of this.badges) {
                if (badgesData[badge.id]) {
                    console.log(`Badge ${badge.id} already unlocked`);
                    continue; // Already unlocked
                }

                let unlocked = false;
                switch (badge.requirement.type) {
                    case 'challenges_completed':
                        const totalCompleted = challengeStats.totalCompleted || 0;
                        unlocked = totalCompleted >= badge.requirement.value;
                        console.log(`Badge ${badge.id}: challenges_completed check - ${totalCompleted} >= ${badge.requirement.value} = ${unlocked}`);
                        break;
                    case 'streak':
                        const streak = userStats.protectionStreak || 0;
                        unlocked = streak >= badge.requirement.value;
                        console.log(`Badge ${badge.id}: streak check - ${streak} >= ${badge.requirement.value} = ${unlocked}`);
                        break;
                    case 'total_points':
                        const totalPoints = userStats.totalPoints || 0;
                        unlocked = totalPoints >= badge.requirement.value;
                        console.log(`Badge ${badge.id}: total_points check - ${totalPoints} >= ${badge.requirement.value} = ${unlocked}`);
                        break;
                }

                if (unlocked) {
                    badgesData[badge.id] = {
                        unlockedAt: new Date().toISOString(),
                        points: badge.points
                    };
                    newBadges.push(badge);
                    console.log(`🏆 Badge unlocked: ${badge.id} - ${badge.name.en}`);
                    
                    // Add badge points to total
                    userStats.totalPoints = (userStats.totalPoints || 0) + badge.points;
                }
            }

            if (newBadges.length > 0) {
                await chrome.storage.local.set({ badgesData, userStats });
                console.log(`Saved ${newBadges.length} new badges to storage`);
            }

            return newBadges;
        } catch (error) {
            console.error('Error checking badges:', error);
            return [];
        }
    }

    // Get user's earned badges
    async getEarnedBadges() {
        try {
            const data = await chrome.storage.local.get(['badgesData']);
            const badgesData = data.badgesData || {};
            
            return this.badges.filter(badge => badgesData[badge.id]).map(badge => ({
                ...badge,
                unlockedAt: badgesData[badge.id].unlockedAt
            }));
        } catch (error) {
            console.error('Error getting earned badges:', error);
            return [];
        }
    }

    // Get available challenges for selection
    getAvailableChallenges() {
        const allChallenges = [
            ...this.challenges.daily,
            ...this.challenges.weekly,
            ...this.challenges.monthly
        ];
        
        return allChallenges.map(challenge => ({
            ...challenge,
            title: challenge.translations[this.currentLanguage]?.title || challenge.translations.en.title,
            description: challenge.translations[this.currentLanguage]?.description || challenge.translations.en.description,
            emoji: challenge.translations[this.currentLanguage]?.emoji || challenge.translations.en.emoji
        }));
    }

    // Find challenge by ID
    findChallengeById(challengeId) {
        const allChallenges = [
            ...this.challenges.daily,
            ...this.challenges.weekly,
            ...this.challenges.monthly
        ];
        return allChallenges.find(c => c.id === challengeId);
    }

    // Set language for translations
    setLanguage(language) {
        this.currentLanguage = language;
    }

    // Get challenge statistics
    async getChallengeStats() {
        try {
            const data = await chrome.storage.local.get(['challengeStats', 'userStats']);
            return {
                challengeStats: data.challengeStats || {
                    totalCompleted: 0,
                    totalPoints: 0,
                    currentStreak: 0,
                    longestStreak: 0
                },
                userStats: data.userStats || {
                    totalPoints: 0,
                    challengesCompleted: 0,
                    protectionStreak: 0
                }
            };
        } catch (error) {
            console.error('Error getting challenge stats:', error);
            return {
                challengeStats: { totalCompleted: 0, totalPoints: 0, currentStreak: 0, longestStreak: 0 },
                userStats: { totalPoints: 0, challengesCompleted: 0, protectionStreak: 0 }
            };
        }
    }

    // Calculate daily points based on activity
    async calculateDailyPoints(blocksToday = 0) {
        let points = 0;
        
        // Perfect day bonus
        if (blocksToday === 0) {
            points += this.pointsSystem.perfectDay;
        } else {
            // Penalty for blocks
            points += blocksToday * this.pointsSystem.blockPenalty;
        }

        return Math.max(0, points); // Don't go negative
    }

    // Update points for streak milestones
    async updateStreakPoints(currentStreak) {
        const bonusPoints = this.pointsSystem.streakBonus[currentStreak];
        if (bonusPoints) {
            try {
                const data = await chrome.storage.local.get(['userStats']);
                const userStats = data.userStats || { totalPoints: 0 };
                userStats.totalPoints += bonusPoints;
                await chrome.storage.local.set({ userStats });
                return bonusPoints;
            } catch (error) {
                console.error('Error updating streak points:', error);
            }
        }
        return 0;
    }

    // Check if user can start a new challenge today
    async canStartChallengeToday() {
        try {
            const data = await chrome.storage.local.get(['lastChallengeStartDate', 'currentChallenge']);
            const today = new Date().toISOString().split('T')[0];
            
            // If there's already an active challenge, can't start another
            if (data.currentChallenge && !data.currentChallenge.completed) {
                return { canStart: false, reason: 'active_challenge_exists' };
            }
            
            // If user already started a challenge today, can't start another
            if (data.lastChallengeStartDate === today) {
                return { canStart: false, reason: 'already_started_today' };
            }
            
            return { canStart: true, reason: null };
        } catch (error) {
            console.error('Error checking if can start challenge:', error);
            return { canStart: false, reason: 'error' };
        }
    }

    // Debug function to manually award a badge (for testing)
    async debugAwardBadge(badgeId) {
        try {
            const badge = this.badges.find(b => b.id === badgeId);
            if (!badge) {
                console.error(`Badge with ID ${badgeId} not found`);
                return false;
            }

            const data = await chrome.storage.local.get(['badgesData', 'userStats']);
            const badgesData = data.badgesData || {};
            const userStats = data.userStats || {};

            if (badgesData[badgeId]) {
                console.log(`Badge ${badgeId} is already earned`);
                return false;
            }

            badgesData[badgeId] = {
                unlockedAt: new Date().toISOString(),
                points: badge.points
            };

            userStats.totalPoints = (userStats.totalPoints || 0) + badge.points;

            await chrome.storage.local.set({ badgesData, userStats });
            console.log(`🏆 Debug: Badge ${badgeId} manually awarded!`);
            
            return true;
        } catch (error) {
            console.error('Error manually awarding badge:', error);
            return false;
        }
    }

    // Debug function to reset all badges (for testing)
    async debugResetBadges() {
        try {
            await chrome.storage.local.set({ badgesData: {} });
            console.log('🔄 Debug: All badges reset!');
            return true;
        } catch (error) {
            console.error('Error resetting badges:', error);
            return false;
        }
    }
}

// Export for use in popup
if (typeof window !== 'undefined') {
    window.IslamicChallengeSystem = IslamicChallengeSystem;
}


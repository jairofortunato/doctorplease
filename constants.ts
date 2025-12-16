export const GAME_CONSTANTS = {
  START_HOUR: 7, // 07:00
  END_HOUR: 19,  // 19:00
  TOTAL_MINUTES: 12 * 60, // 720 minutes in shift
  SHIFT_DURATION_MS: 600 * 1000, // 10 minutes real time = 600 seconds
  
  // Game loop tick rate
  TICK_RATE_MS: 100, 
  
  // Scoring
  SALARY_BASE: 50,
  REWARD_CORRECT: 20,
  PENALTY_WRONG: 30,
  PENALTY_UNSEEN: 10,
  
  STARTING_REPUTATION: 100,
  REPUTATION_PENALTY_SEVERE: 25,
  REPUTATION_PENALTY_MINOR: 5,
};

// Calculate game minutes per real second tick
// 720 game minutes / 600 real seconds = 1.2 game minutes per real second
export const GAME_MINUTES_PER_SECOND = (GAME_CONSTANTS.TOTAL_MINUTES / (GAME_CONSTANTS.SHIFT_DURATION_MS / 1000));
import { Injectable } from '@nestjs/common';

export interface BatsmanScore {
  name: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  isOnStrike: boolean;
}

export interface BowlerStats {
  name: string;
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
  economy: number;
}

export interface InningsScore {
  team: string;
  runs: number;
  wickets: number;
  overs: number;
  runRate: number;
}

export interface MatchScore {
  matchId: string;
  title: string;
  venue: string;
  matchType: string;
  status: string;
  result?: string;
  team1: string;
  team2: string;
  team1Flag: string;
  team2Flag: string;
  currentInnings: InningsScore;
  previousInnings?: InningsScore;
  batsmen: BatsmanScore[];
  bowlers: BowlerStats[];
  recentBalls: string[];
  target?: number;
  requiredRunRate?: number;
}

export interface LiveMatchSummary {
  matchId: string;
  title: string;
  team1: string;
  team2: string;
  team1Flag: string;
  team2Flag: string;
  score: string;
  status: string;
  matchType: string;
}

@Injectable()
export class CricketService {
  private readonly matches: MatchScore[] = [
    {
      matchId: 'match-001',
      title: 'India vs Australia - 3rd Test',
      venue: 'Narendra Modi Stadium, Ahmedabad',
      matchType: 'TEST',
      status: 'LIVE',
      team1: 'India',
      team2: 'Australia',
      team1Flag: '🇮🇳',
      team2Flag: '🇦🇺',
      currentInnings: {
        team: 'India',
        runs: 287,
        wickets: 4,
        overs: 78.3,
        runRate: 3.66,
      },
      previousInnings: {
        team: 'Australia',
        runs: 480,
        wickets: 10,
        overs: 134.0,
        runRate: 3.58,
      },
      target: 481,
      requiredRunRate: 5.12,
      batsmen: [
        {
          name: 'V. Kohli',
          runs: 89,
          balls: 142,
          fours: 10,
          sixes: 1,
          strikeRate: 62.67,
          isOnStrike: true,
        },
        {
          name: 'R. Jadeja',
          runs: 34,
          balls: 58,
          fours: 4,
          sixes: 0,
          strikeRate: 58.62,
          isOnStrike: false,
        },
      ],
      bowlers: [
        {
          name: 'P. Cummins',
          overs: 22,
          maidens: 5,
          runs: 67,
          wickets: 2,
          economy: 3.04,
        },
        {
          name: 'N. Lyon',
          overs: 31,
          maidens: 8,
          runs: 88,
          wickets: 2,
          economy: 2.83,
        },
      ],
      recentBalls: ['1', '0', '4', 'W', '0', '2', '1', '6', '0', '1'],
    },
    {
      matchId: 'match-002',
      title: 'England vs South Africa - 2nd ODI',
      venue: "Lord's Cricket Ground, London",
      matchType: 'ODI',
      status: 'LIVE',
      team1: 'England',
      team2: 'South Africa',
      team1Flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
      team2Flag: '🇿🇦',
      currentInnings: {
        team: 'England',
        runs: 198,
        wickets: 3,
        overs: 32.4,
        runRate: 6.06,
      },
      previousInnings: {
        team: 'South Africa',
        runs: 312,
        wickets: 8,
        overs: 50.0,
        runRate: 6.24,
      },
      target: 313,
      requiredRunRate: 6.73,
      batsmen: [
        {
          name: 'J. Root',
          runs: 78,
          balls: 82,
          fours: 8,
          sixes: 2,
          strikeRate: 95.12,
          isOnStrike: false,
        },
        {
          name: 'B. Stokes',
          runs: 45,
          balls: 38,
          fours: 5,
          sixes: 2,
          strikeRate: 118.42,
          isOnStrike: true,
        },
      ],
      bowlers: [
        {
          name: 'K. Rabada',
          overs: 8,
          maidens: 0,
          runs: 52,
          wickets: 2,
          economy: 6.5,
        },
        {
          name: 'A. Nortje',
          overs: 7,
          maidens: 1,
          runs: 41,
          wickets: 1,
          economy: 5.86,
        },
      ],
      recentBalls: ['6', '0', '1', '4', '2', '0', 'W', '1', '0', '4'],
    },
    {
      matchId: 'match-003',
      title: 'Pakistan vs New Zealand - T20I',
      venue: 'Gaddafi Stadium, Lahore',
      matchType: 'T20',
      status: 'COMPLETED',
      result: 'Pakistan won by 23 runs',
      team1: 'Pakistan',
      team2: 'New Zealand',
      team1Flag: '🇵🇰',
      team2Flag: '🇳🇿',
      currentInnings: {
        team: 'New Zealand',
        runs: 152,
        wickets: 9,
        overs: 20.0,
        runRate: 7.6,
      },
      previousInnings: {
        team: 'Pakistan',
        runs: 175,
        wickets: 6,
        overs: 20.0,
        runRate: 8.75,
      },
      batsmen: [
        {
          name: 'M. Rizwan',
          runs: 67,
          balls: 45,
          fours: 5,
          sixes: 3,
          strikeRate: 148.88,
          isOnStrike: false,
        },
        {
          name: 'B. Azam',
          runs: 55,
          balls: 40,
          fours: 6,
          sixes: 2,
          strikeRate: 137.5,
          isOnStrike: false,
        },
      ],
      bowlers: [
        {
          name: 'S. Afridi',
          overs: 4,
          maidens: 0,
          runs: 28,
          wickets: 3,
          economy: 7.0,
        },
        {
          name: 'H. Rauf',
          overs: 4,
          maidens: 0,
          runs: 32,
          wickets: 2,
          economy: 8.0,
        },
      ],
      recentBalls: ['1', '2', '4', '1', 'W', '0', '6', '1', '2', 'W'],
    },
  ];

  getAllMatches(): MatchScore[] {
    return this.matches;
  }

  getLiveMatchSummaries(): LiveMatchSummary[] {
    return this.matches.map((m) => ({
      matchId: m.matchId,
      title: m.title,
      team1: m.team1,
      team2: m.team2,
      team1Flag: m.team1Flag,
      team2Flag: m.team2Flag,
      score: `${m.currentInnings.runs}/${m.currentInnings.wickets} (${m.currentInnings.overs} ov)`,
      status: m.status,
      matchType: m.matchType,
    }));
  }

  getMatchById(matchId: string): MatchScore | undefined {
    return this.matches.find((m) => m.matchId === matchId);
  }
}

import type { Game } from "../src/utils/types";

type Tester = {
    ID: string,
    username: string,
    password?: string,
    JWT: string
}

export const tester1: Tester = {
    ID: '1234abcd',
    username: 'tester1',
    password: 'Password1234!',
    JWT: 'avalidjwt'
};

export const newTester: Tester = {
    ID: '5678efgh',
    username: 'tester0',
    password: 'Password1234!',
    JWT: 'avalidjwt'
};

export const deleteTester: Tester = {
    ID: '9012ijkl',
    username: 'delete',
    password: 'Password1234!',
    JWT: 'DELETEME'
};

export const invalidTester: Tester = {
    ID: '3456mnop',
    username: 'invalid',
    password: 'Password1234!',
    JWT: 'INVALID'
};

export const tester2: Tester = {
    ID: '7890qrst',
    username: 'tester2',
    password: 'Password1234!',
    JWT: 'avalidjwt'
};

export function getTesterWithoutPassword(testerObj: Tester): Tester {
    const { password, ...testerWithoutPassword } = testerObj;

    return testerWithoutPassword;
}

export const games: Game[] = [
    {
        _id: 'game1ID',
        date: new Date(2026, 0, 10, 20, 10, 5),
        player: getTesterWithoutPassword(tester1),
        difficulty: 1,
        hasWon: true,
        points: 6,
        totalPoints: 6,
        time: 42
    },
    {
        _id: 'game2ID',
        date: new Date(2026, 0, 10, 20, 10, 10),
        player: getTesterWithoutPassword(tester2),
        difficulty: 2,
        hasWon: false,
        points: 4,
        totalPoints: 9,
        time: 60
    },
    {
        _id: 'game3ID',
        date: new Date(2026, 0, 10, 20, 10, 15),
        player: getTesterWithoutPassword(tester1),
        difficulty: 1,
        hasWon: true,
        points: 6,
        totalPoints: 6,
        time: 37
    },
    {
        _id: 'game4ID',
        date: new Date(2026, 0, 10, 20, 10, 20),
        player: getTesterWithoutPassword(tester2),
        difficulty: 2,
        hasWon: true,
        points: 6,
        totalPoints: 9,
        time: 22
    },
    {
        _id: 'game5ID',
        date: new Date(2026, 0, 10, 20, 10, 25),
        player: getTesterWithoutPassword(tester1),
        difficulty: 1,
        hasWon: true,
        points: 6,
        totalPoints: 6,
        time: 26
    },
    {
        _id: 'game6ID',
        date: new Date(2026, 0, 10, 20, 10, 30),
        player: getTesterWithoutPassword(tester2),
        difficulty: 2,
        hasWon: true,
        points: 9,
        totalPoints: 9,
        time: 51
    }
];

export function getRecentTestGames(gameArray: Game[], playerID?: string): Game[] {    
    let newestGames = gameArray.toSorted((a: Game, b: Game) => {
        if(a.date < b.date){
            return 1;
        }else if(a.date > b.date){
            return -1;
        }

        return 0;
    });

    if(playerID){
        newestGames = newestGames.filter((game: Game) => game.player.ID === playerID);
    }

    return newestGames.slice(0, 5);
};
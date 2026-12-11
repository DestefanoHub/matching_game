import { renderWithProviders, screen, waitFor, within } from './utils';
import { server } from './mocks/node';
import { http, HttpResponse } from 'msw';

import { type Game } from '../src/utils/types';
import { tester1, newTester, getTesterWithoutPassword } from './data';

import Home from '../src/pages/Home';

describe('Home Page', () => {
    describe('Tests when the user is logged out', () => {
        test('Game history: no general games', async () => {
            server.use(
                http.get<{playerID?: string}, never, Game[][]>('http://localhost:3100/game/getRecentGames/:playerID?', async () => {
                    return HttpResponse.json([[]], {status: 200});
                })
            );
            
            renderWithProviders(<Home />);
            
            const recentGames = await screen.findByTestId('recentGames');
            const recentGamesHeader = await within(recentGames).findByText('Top 5 Recent Games:');
            const noRecentGames = await within(recentGames).findByText('No games...yet!');

            expect(recentGamesHeader).toBeVisible();
            expect(noRecentGames).toBeVisible();
            await expect(screen.findByTestId('playerRecentGames')).rejects.toThrow();
        });

        test('Game history: yes general games', async () => {
            renderWithProviders(<Home />);

            const recentGames = await screen.findByTestId('recentGames');
            const recentGamesHeader = await within(recentGames).findByText('Top 5 Recent Games:');

            expect(recentGamesHeader).toBeVisible();
            await expect(within(recentGames).findByText('No games...yet!')).rejects.toThrow();
            await expect(screen.findByTestId('playerRecentGames')).rejects.toThrow();
        });
    });

    describe('Tests when the user is logged in', () => {
        test('Games history: no general games, no player games', async () => {
             server.use(
                http.get<{playerID?: string}, never, Game[][]>('http://localhost:3100/game/getRecentGames/:playerID?', async () => {
                    return HttpResponse.json([[], []], {status: 200});
                })
            );
            
            renderWithProviders(<Home />, {preloadedState: {
                session: getTesterWithoutPassword(tester1)
            }});
            
            const recentGames = await screen.findByTestId('recentGames');
            const recentGamesHeader = await within(recentGames).findByText('Top 5 Recent Games:');
            const noRecentGames = await within(recentGames).findByText('No games...yet!');

            const playerRecentGames = await screen.findByTestId('playerRecentGames');
            const playerRecentGamesHeader = await within(playerRecentGames).findByText('Your Top 5 Recent Games:');
            const noPlayerRecentGames = await within(playerRecentGames).findByText('No games...yet!');

            expect(recentGamesHeader).toBeVisible();
            expect(noRecentGames).toBeVisible();

            expect(playerRecentGamesHeader).toBeVisible();
            expect(noPlayerRecentGames).toBeVisible();
        });

        test('Games history: yes general games, no player games', async () => {
            renderWithProviders(<Home />, {preloadedState: {
                session: getTesterWithoutPassword(newTester)
            }});

            const recentGames = await screen.findByTestId('recentGames');
            const recentGamesHeader = await within(recentGames).findByText('Top 5 Recent Games:');

            const playerRecentGames = await screen.findByTestId('playerRecentGames');
            const playerRecentGamesHeader = await within(playerRecentGames).findByText('Your Top 5 Recent Games:');
            const noPlayerRecentGames = await within(playerRecentGames).findByText('No games...yet!');

            expect(recentGamesHeader).toBeVisible();
            await expect(within(recentGames).findByText('No games...yet!')).rejects.toThrow();

            expect(playerRecentGamesHeader).toBeVisible();
            expect(noPlayerRecentGames).toBeVisible();
        });

        test('Games history: yes general games, yes player games', async () => {
            renderWithProviders(<Home />, {preloadedState: {
                session: getTesterWithoutPassword(tester1)
            }});

            const recentGames = await screen.findByTestId('recentGames');
            const recentGamesHeader = await within(recentGames).findByText('Top 5 Recent Games:');

            const playerRecentGames = await screen.findByTestId('playerRecentGames');
            const playerRecentGamesHeader = await within(playerRecentGames).findByText('Your Top 5 Recent Games:');

            expect(recentGamesHeader).toBeVisible();
            await expect(within(recentGames).findByText('No games...yet!')).rejects.toThrow();

            expect(playerRecentGamesHeader).toBeVisible();
            await expect(within(playerRecentGames).findByText('No games...yet!')).rejects.toThrow();
        });
    });
});
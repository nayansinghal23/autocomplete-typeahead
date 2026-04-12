import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event';

import TypeAhead from '@/components/TypeAhead'


describe('TypeAhead', () => {
    const recipes = ['Recipe 1', 'Recipe 2', 'Recipe 3'];

    beforeEach(() => { // Runs before every single test case in the file. Avoids state leaking between tests.
        jest.useFakeTimers(); // Replaces real timers (setTimeout, setInterval, etc.) with mocked timers.
        global.fetch = jest.fn().mockResolvedValue({ // mocking fetch to test API calls.
            json: () => Promise.resolve({
                recipes,
            })
        });
    });

    afterEach(() => { // Runs after every test case. Cleans up everything you mocked.
        jest.useRealTimers();
        jest.restoreAllMocks();
    });

    it('should render search-box', () => {
        render(<TypeAhead />)

        const searchBox = screen.getByRole('combobox');
        expect(searchBox).toBeInTheDocument();
        expect(searchBox).toHaveAttribute('placeholder', 'Search');
        expect(searchBox).toHaveValue('');
    })

    it('should search recipes when user types', async() => {
        const user = userEvent.setup({
            advanceTimers: jest.advanceTimersByTime,
        });
        render(<TypeAhead />)

        const searchBox = screen.getByRole('combobox');
        await user.click(searchBox);
        expect(searchBox).toHaveFocus();

        const loader = screen.getByText(/loading.../i);
        expect(loader).toBeInTheDocument();

        const recipesList = await screen.findByRole('listbox');
        expect(recipesList).toBeInTheDocument();

        jest.advanceTimersByTime(500); // Advances the timer by 500ms.
        await waitFor(() => { // waitFor is needed because fetch is async.
            expect(global.fetch).toHaveBeenCalledTimes(1);
            expect(global.fetch).toHaveBeenCalledWith('https://dummyjson.com/recipes/search?q=');
        });
        const items = await screen.findAllByRole('option');
        expect(items).toHaveLength(3);
    });

    it('should hide recipes list when search input loses focus', async () => {
        const user = userEvent.setup({
            advanceTimers: jest.advanceTimersByTime,
        });
        render(
            <div>
                <TypeAhead />
                <button type="button">Move focus here</button>
            </div>,
        );

        const searchBox = screen.getByRole('combobox');
        await user.click(searchBox);

        jest.advanceTimersByTime(500);
        await waitFor(() => {
            expect(global.fetch).toHaveBeenCalledTimes(1);
        });
        await screen.findByRole('listbox');
        await user.click(screen.getByRole('button', { name: /move focus here/i }));

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        expect(searchBox).not.toHaveFocus();
    });
})
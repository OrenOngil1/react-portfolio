import { render, screen } from '@testing-library/react';
import { readdir } from 'fs/promises'
import { join } from 'path'
import App from './App';


const getSubDirectories = async (directory) =>
  (await readdir(directory, { withFileTypes: true }))
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name)

test('renders all components', async () => {
  render(<App />);
  const expected = await getSubDirectories(join(__dirname, 'components'));
  const rendered = screen.queryAllByTestId(/./).map(element => element.dataset.testid);
  expect(rendered).toEqual(expect.arrayContaining(expected));
});

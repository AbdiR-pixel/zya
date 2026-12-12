type DirEntry = { name: string; isDirectory(): boolean };
const fs = jest.requireActual<{
  readdirSync(dir: string, options: { withFileTypes: true }): DirEntry[];
  readFileSync(file: string, encoding: 'utf8'): string;
}>('fs');

function sources(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = `${dir}/${entry.name}`;
    return entry.isDirectory() ? sources(full) : /\.tsx?$/.test(entry.name) ? [full] : [];
  });
}

describe('imports d’icônes', () => {
  it('n’utilise qu’une seule famille d’icônes, celle de @/components/icons', () => {
    const offenders = [...sources('app'), ...sources('src')].filter((file) =>
      /from ['"]phosphor-react-native/.test(fs.readFileSync(file, 'utf8')),
    );
    expect(offenders).toEqual([]);
  });
});

import { Project } from 'ts-morph';
import { beforeEach, describe, expect, it } from 'vitest';

import { getKindType } from '../get-kind-type';
import { createProject } from '../typescript/create-project';

describe('getKindType', () => {
  let project: Project;

  beforeEach(() => {
    project = createProject({ useInMemoryFileSystem: true });
  });

  it.each(['Component', 'Directive', 'Pipe', 'Injectable', 'Service', 'NgModule'])(
    'should give a class decorated with @%s its Angular kind',
    (decorator: string) => {
      const sourceFile = project.createSourceFile(
        'code.ts',
        `
          declare function ${decorator}(options?: unknown): ClassDecorator;

          @${decorator}()
          export class Test {}
        `,
      );

      expect(getKindType(sourceFile.getClassOrThrow('Test'))).toBe(decorator);
    },
  );

  it('should give a class without an Angular decorator the class kind', () => {
    const sourceFile = project.createSourceFile('code.ts', `export class Test {}`);

    expect(getKindType(sourceFile.getClassOrThrow('Test'))).toBe('Class');
  });
});

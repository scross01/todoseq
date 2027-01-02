/**
 * @jest-environment jsdom
 */

import { SavedSearchDialog } from '../src/view/components/saved-search-dialog';
import { installObsidianDomMocks } from './helpers/obsidian-dom-mock';
import { SavedSearch } from '../src/settings/settings-types';

beforeAll(() => {
  installObsidianDomMocks();
});

afterEach(() => {
  document.body.innerHTML = '';
});

function getSortOrderSelect(): HTMLSelectElement {
  const fields = Array.from(
    document.querySelectorAll('.todoseq-saved-search-field'),
  );
  const sortOrderField = fields.find(
    (field) => field.querySelector('label')?.textContent === 'Sort order',
  );
  expect(sortOrderField).toBeDefined();
  const select = sortOrderField!.querySelector('select');
  expect(select).not.toBeNull();
  return select as HTMLSelectElement;
}

function getInputsAndSaveButton(): {
  nameInput: HTMLInputElement;
  queryInput: HTMLInputElement;
  saveBtn: HTMLButtonElement;
} {
  const modal = document.querySelector('.todoseq-saved-search-modal');
  expect(modal).not.toBeNull();
  const inputs = modal!.querySelectorAll('input');
  const saveBtn = modal!.querySelector(
    '.todoseq-saved-search-btn-save',
  ) as HTMLButtonElement;
  expect(saveBtn).not.toBeNull();
  return {
    nameInput: inputs[0] as HTMLInputElement,
    queryInput: inputs[1] as HTMLInputElement,
    saveBtn,
  };
}

describe('SavedSearchDialog - Sort order field', () => {
  it('renders Sort order dropdown with expected options', () => {
    const dialog = new SavedSearchDialog({
      query: 'state:active',
      onSave: jest.fn(),
      onCancel: jest.fn(),
    });
    dialog.open();

    const select = getSortOrderSelect();
    const options = Array.from(select.options).map((o) => ({
      value: o.value,
      text: o.textContent,
    }));
    expect(options).toEqual([
      { value: '', text: 'Use current setting' },
      { value: 'default', text: 'Default' },
      { value: 'inverted', text: 'Inverted' },
    ]);

    dialog.close();
  });

  it.each([
    [true, 'inverted'],
    [false, 'default'],
    [undefined, ''],
  ] as const)(
    'prefills create mode from currentInvertSortOrder=%s as "%s"',
    (currentInvertSortOrder, expectedValue) => {
      const dialog = new SavedSearchDialog({
        query: 'tag:journal',
        currentInvertSortOrder,
        onSave: jest.fn(),
        onCancel: jest.fn(),
      });
      dialog.open();

      const select = getSortOrderSelect();
      expect(select.value).toBe(expectedValue);

      dialog.close();
    },
  );

  it('prefills edit mode strictly from existingSearch.invertSortOrder without pollution from currentInvertSortOrder', () => {
    const legacySearch: SavedSearch = {
      id: 'legacy-1',
      name: 'Legacy',
      query: 'tag:journal',
    };
    const dialogLegacy = new SavedSearchDialog({
      existingSearch: legacySearch,
      currentInvertSortOrder: true,
      onSave: jest.fn(),
      onCancel: jest.fn(),
    });
    dialogLegacy.open();
    expect(getSortOrderSelect().value).toBe('');
    dialogLegacy.close();

    const invertedSearch: SavedSearch = {
      id: 'inv-1',
      name: 'Inverted',
      query: 'tag:journal',
      invertSortOrder: true,
    };
    const dialogInverted = new SavedSearchDialog({
      existingSearch: invertedSearch,
      currentInvertSortOrder: false,
      onSave: jest.fn(),
      onCancel: jest.fn(),
    });
    dialogInverted.open();
    expect(getSortOrderSelect().value).toBe('inverted');
    dialogInverted.close();

    const defaultSearch: SavedSearch = {
      id: 'def-1',
      name: 'Default',
      query: 'tag:journal',
      invertSortOrder: false,
    };
    const dialogDefault = new SavedSearchDialog({
      existingSearch: defaultSearch,
      currentInvertSortOrder: true,
      onSave: jest.fn(),
      onCancel: jest.fn(),
    });
    dialogDefault.open();
    expect(getSortOrderSelect().value).toBe('default');
    dialogDefault.close();
  });

  it.each([
    ['inverted', true],
    ['default', false],
    ['', undefined],
  ] as const)(
    'maps selected Sort order "%s" to invertSortOrder=%s on save',
    (selectedValue, expectedInvert) => {
      const onSave = jest.fn();
      const dialog = new SavedSearchDialog({
        query: 'tag:journal',
        onSave,
        onCancel: jest.fn(),
      });
      dialog.open();

      const { nameInput, saveBtn } = getInputsAndSaveButton();
      nameInput.value = 'Journal Tasks';
      const select = getSortOrderSelect();
      select.value = selectedValue;

      saveBtn.click();

      expect(onSave).toHaveBeenCalledTimes(1);
      expect(onSave).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'Journal Tasks',
          query: 'tag:journal',
          invertSortOrder: expectedInvert,
        }),
      );
    },
  );
});

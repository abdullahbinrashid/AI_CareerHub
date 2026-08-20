# Accessibility Notes

## Handwritten Components

The Modal, Tabs, and Disclosure components were implemented from scratch with React and TypeScript. They do not rely on a component library.

## Modal vs shadcn Dialog

Our handwritten Modal in `src/components/playground/Modal.tsx`:

- Renders only while open with `role="dialog"` and `aria-modal="true"`.
- Associates the dialog with its title through a React-generated ID and `aria-labelledby`.
- Moves focus to the close button when opening.
- Handles Escape to close.
- Handles Tab and Shift+Tab locally, wrapping focus between the first and last focusable elements.
- Handles the no-focusable-elements case by focusing the dialog itself.
- Restores focus to the element that was active when the modal opened.
- Locks document body scrolling while open.

The generated shadcn Dialog in `src/components/ui/dialog.tsx` delegates behavior to `@base-ui/react/dialog`. Its `DialogPopup` configures initial focus, return focus, modal behavior, and popup focus restoration through Base UI. Its `DialogTrigger` also provides dialog trigger relationships including `aria-haspopup`, `aria-expanded`, and `aria-controls`.

Concrete differences:

1. **Focus containment:** our Modal implements focus trapping locally with a `keydown` listener that handles Tab and Shift+Tab. The generated Dialog delegates modal focus containment and outside-focus behavior to Base UI's dedicated focus-management primitives. This matters because local keyboard wrapping covers the handled Tab path, while a dedicated modal focus manager also owns focus behavior at the dialog boundary and when focus moves outside through other mechanisms.

2. **Dialog description support:** our Modal explicitly associates the dialog with its title through `aria-labelledby`, but it does not expose a built-in description component or `aria-describedby` relationship. The generated Dialog includes `DialogDescription`; Base UI registers its ID and applies `aria-describedby` to the popup. This matters because assistive technologies can receive the dialog's supporting explanation automatically, rather than only its title.

The handwritten Modal already provides equivalent behavior for basic dialog semantics, title association, Escape handling, close-button keyboard access, basic Tab wrapping, focus restoration, scroll locking, and the empty-focusable-content fallback.

## Tabs vs shadcn Tabs

Our handwritten Tabs in `src/components/playground/Tabs.tsx` uses `role="tablist"`, `role="tab"`, and `role="tabpanel"`. It provides `aria-selected`, `aria-controls`, and `aria-labelledby`, creates stable IDs from `useId`, uses roving `tabIndex`, hides inactive panels with `hidden`, supports mouse activation, and handles ArrowLeft, ArrowRight, Home, and End navigation with wrapping. Its arrow-key navigation automatically activates the destination tab as focus moves. The selected panel has `tabIndex={0}` so Tab can move into the panel or its next focusable element.

The generated shadcn Tabs in `src/components/ui/tabs.tsx` delegates to `@base-ui/react/tabs`. Its default `TabsList` configuration does not enable `activateOnFocus`. With that default, arrow-key navigation moves focus/highlight, while Enter or Space activates the tab. This is a different supported interaction approach, not a universal accessibility failure: automatic activation and manual activation are both valid patterns when implemented consistently.

The generated implementation also provides Base UI infrastructure for generalized composite navigation, looping focus, disabled-tab handling, vertical orientation, and context-managed tab/panel IDs and relationships. The source comparison confirmed that `TabsList` supports `loopFocus`, `TabsRoot` supports orientation and controlled/uncontrolled values, `TabsTab` supplies tab ARIA attributes, and `TabsPanel` supplies panel relationships and hidden state.

## Disclosure

Our handwritten Disclosure in `src/components/playground/Disclosure.tsx` uses a native button trigger. The trigger exposes `aria-expanded` and `aria-controls`, and the controlled content receives a stable React-generated ID. Native button behavior supports mouse, Enter, and Space interaction. Collapsed content uses the native `hidden` attribute so it is not incorrectly exposed while closed. The trigger has a visible focus indicator and the expanded/collapsed state is shown visually.

No shadcn Disclosure component was added, so no Disclosure comparison is included.

## Keyboard Testing

The following checklist reflects the keyboard behavior implemented and source-verified for the playground components:

### Modal

- Tab and Shift+Tab remain within the modal through the local focus-wrap handler.
- Escape closes the modal.
- Focus returns to the triggering element after close.

### Tabs

- ArrowLeft and ArrowRight move between tabs and wrap between the first and last tabs.
- Home moves to the first tab.
- End moves to the last tab.
- Tab can move from the active tab into the selected panel or its next appropriate focusable element.

### Disclosure

- Tab reaches the native disclosure trigger.
- Enter toggles the disclosure through native button behavior.
- Space toggles the disclosure through native button behavior.
- `aria-expanded` changes with the open state.

import {
  ActionMenu,
  Button,
  Dialog,
  IconButton,
  Popover,
  SearchList,
  Switch,
  TextField,
} from "@ghoul/ui";
<Button type="submit" variant="outline">
  Save
</Button>;
<IconButton label="Close">×</IconButton>;
<TextField label="Name" autoComplete="name" />;
<Switch label="Sound" defaultChecked />;
<SearchList
  label="Find a model"
  query=""
  onQuery={() => {}}
  items={[
    {
      id: "local",
      label: "Local",
      detail: "On this device",
      selected: true,
      onSelect() {},
    },
  ]}
/>;
<ActionMenu
  label="Reasoning"
  iconOnly={false}
  trigger={
    <>
      <svg />
      Low
    </>
  }
  items={[
    { label: "Low", selected: true, onSelect() {} },
    { label: "High", selected: false, onSelect() {} },
  ]}
/>;
<SearchList
  label="Search"
  query=""
  onQuery={() => {}}
  items={[
    // @ts-expect-error Every search result needs its own stable identifier
    { label: "Open", onSelect() {} },
  ]}
/>;
// @ts-expect-error Unknown visual variant
<Button variant="outlien">Save</Button>;
// @ts-expect-error An icon needs a name
<IconButton>×</IconButton>;
// @ts-expect-error No inline appearance changes
<Button style={{ color: "red" }}>Save</Button>;
<Dialog open title="Review details" initialFocus="content" onClose={() => {}}>
  <p>Read the changes before continuing.</p>
  <footer>
    <Button>Confirm</Button>
  </footer>
</Dialog>;
<Dialog open title="Rename conversation" onClose={() => {}}>
  <footer>
    <Button>Save</Button>
  </footer>
</Dialog>;
<ActionMenu
  label="Message actions"
  align="end"
  trigger="More"
  size="small"
  items={[
    { label: "Copy", description: "Plain text", shortcut: "⌘C", onSelect() {} },
    {
      label: "Options",
      panelTitle: "Options for this device",
      detail: "Auto",
      panel: [{ label: "Auto", onSelect() {} }],
    },
    { label: "Find", panel: (close) => <Button onClick={close}>Done</Button> },
    {
      label: "Delete",
      icon: <svg />,
      separator: true,
      disabled: true,
      onSelect() {},
    },
  ]}
/>;
<Popover label="Options" trigger={(props) => <Button {...props}>More</Button>}>
  {(close) => <Button onClick={close}>Done</Button>}
</Popover>;
// @ts-expect-error A dialog needs a visible title that names it
<Dialog open onClose={() => {}}>
  Body
</Dialog>;
// @ts-expect-error An icon trigger needs a name for the menu
<ActionMenu trigger={<svg />} items={[]} />;
// @ts-expect-error Every action needs a handler
<ActionMenu label="More" trigger="More" items={[{ label: "Copy" }]} />;

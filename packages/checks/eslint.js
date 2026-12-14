export const ghoulRules = {
  "no-restricted-imports": [
    "error",
    {
      patterns: [
        {
          group: ["**/packages/ui/**", "@ghoul/ui/src/**", "@ghoul/ui/dist/**"],
          message: "Import public controls from @ghoul/ui.",
        },
      ],
    },
  ],
  "no-restricted-syntax": [
    "error",
    {
      selector:
        'JSXAttribute[name.name="style"] ObjectExpression > Property[key.name=/^(color|backgroundColor|borderColor)$/] > Literal.value[value=/^#/]',
      message:
        "Use a Ghoul color token. Define fixed theme values in the theme stylesheet.",
    },
    {
      selector:
        'JSXOpeningElement[name.name="dialog"], JSXAttribute[name.name="role"] > Literal[value=/^(dialog|alertdialog|menu|menuitem)$/]',
      message:
        "Use Dialog or ActionMenu from @ghoul/ui so focus, Escape and outside presses behave the same everywhere.",
    },
  ],
};

/* eslint-disable @typescript-eslint/no-var-requires */
const fs = require("fs");
const path = require("path");

module.exports = function (plop) {
  plop.setGenerator("expo-app", {
    description: "Create a new Expo app in the apps directory",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "App name (will be created in apps/ directory):",
        validate: (value) => {
          if (!value) return "App name is required";
          if (!/^[a-z0-9-]+$/.test(value)) {
            return "App name must be lowercase and contain only letters, numbers, and hyphens";
          }
          const appPath = path.join(process.cwd(), "apps", value);
          if (fs.existsSync(appPath)) {
            return `App "${value}" already exists in apps/ directory`;
          }
          return true;
        }
      }
    ],
    actions: [
      {
        type: "add",
        path: "apps/{{name}}/package.json",
        templateFile: "templates/expo-app/package.json.hbs"
      },
      {
        type: "add",
        path: "apps/{{name}}/app.json",
        templateFile: "templates/expo-app/app.json.hbs"
      },
      {
        type: "add",
        path: "apps/{{name}}/babel.config.js",
        templateFile: "templates/expo-app/babel.config.js.hbs"
      },
      {
        type: "add",
        path: "apps/{{name}}/metro.config.js",
        templateFile: "templates/expo-app/metro.config.js.hbs"
      },
      {
        type: "add",
        path: "apps/{{name}}/index.js",
        templateFile: "templates/expo-app/index.js.hbs"
      },
      {
        type: "add",
        path: "apps/{{name}}/tsconfig.json",
        templateFile: "templates/expo-app/tsconfig.json.hbs"
      },
      {
        type: "add",
        path: "apps/{{name}}/.gitignore",
        templateFile: "templates/expo-app/.gitignore.hbs"
      },
      {
        type: "add",
        path: "apps/{{name}}/app/_layout.tsx",
        templateFile: "templates/expo-app/app/_layout.tsx.hbs"
      },
      {
        type: "add",
        path: "apps/{{name}}/app/index.tsx",
        templateFile: "templates/expo-app/app/index.tsx.hbs"
      }
    ]
  });

  plop.setGenerator("package", {
    description: "Create a new package in the monorepo",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "Package name (without @repo/ prefix):",
        validate: (value) => {
          if (!value) return "Package name is required";
          if (!/^[a-z0-9-]+$/.test(value)) {
            return "Package name must be lowercase and contain only letters, numbers, and hyphens";
          }
          return true;
        }
      },
      {
        type: "list",
        name: "type",
        message: "Package type:",
        choices: [
          { name: "React Hooks", value: "hooks" },
          { name: "React Components", value: "react-components" },
          { name: "React Native Components", value: "react-native-components" },
          { name: "Expo Native Module", value: "expo-native-module" },
          { name: "Utilities", value: "utils" },
          { name: "Empty Package", value: "empty" }
        ]
      },
      {
        type: "input",
        name: "description",
        message: "Package description:",
        default: ""
      }
    ],
    actions: (data) => {
      const actions = [
        {
          type: "add",
          path: "packages/{{name}}/package.json",
          templateFile: "templates/{{type}}/package.json.hbs"
        },
        {
          type: "add",
          path: "packages/{{name}}/tsconfig.json",
          templateFile: "templates/{{type}}/tsconfig.json.hbs"
        },
        {
          type: "add",
          path: "packages/{{name}}/.gitignore",
          templateFile: "templates/{{type}}/.gitignore.hbs"
        }
      ];

      // Add type-specific files
      if (data.type === "hooks") {
        actions.push({
          type: "add",
          path: "packages/{{name}}/index.ts",
          templateFile: "templates/hooks/index.ts.hbs"
        });
        actions.push({
          type: "add",
          path: "packages/{{name}}/hooks/use-example.ts",
          templateFile: "templates/hooks/hook.ts.hbs"
        });
      } else if (data.type === "react-components") {
        actions.push({
          type: "add",
          path: "packages/{{name}}/index.ts",
          templateFile: "templates/react-components/index.ts.hbs"
        });
        actions.push({
          type: "add",
          path: "packages/{{name}}/components/Example.tsx",
          templateFile: "templates/react-components/component.tsx.hbs"
        });
      } else if (data.type === "react-native-components") {
        actions.push({
          type: "add",
          path: "packages/{{name}}/index.ts",
          templateFile: "templates/react-native-components/index.ts.hbs"
        });
        actions.push({
          type: "add",
          path: "packages/{{name}}/components/Example.tsx",
          templateFile: "templates/react-native-components/component.tsx.hbs"
        });
      } else if (data.type === "expo-native-module") {
        actions.push(
          {
            type: "add",
            path: "packages/{{name}}/expo-module.config.json",
            templateFile:
              "templates/expo-native-module/expo-module.config.json.hbs"
          },
          {
            type: "add",
            path: "packages/{{name}}/src/index.ts",
            templateFile: "templates/expo-native-module/src/index.ts.hbs"
          },
          {
            type: "add",
            path: "packages/{{name}}/src/Expo{{pascalCase name}}Module.types.ts",
            templateFile:
              "templates/expo-native-module/src/ExpoModule.types.ts.hbs"
          },
          {
            type: "add",
            path: "packages/{{name}}/src/Expo{{pascalCase name}}Module.native.ts",
            templateFile:
              "templates/expo-native-module/src/ExpoModule.native.ts.hbs"
          },
          {
            type: "add",
            path: "packages/{{name}}/src/Expo{{pascalCase name}}Module.ts",
            templateFile: "templates/expo-native-module/src/ExpoModule.ts.hbs"
          },
          {
            type: "add",
            path: "packages/{{name}}/src/Expo{{pascalCase name}}Module.web.ts",
            templateFile:
              "templates/expo-native-module/src/ExpoModule.web.ts.hbs"
          },
          {
            type: "add",
            path: "packages/{{name}}/ios/Expo{{pascalCase name}}Module.swift",
            templateFile:
              "templates/expo-native-module/ios/ExpoModule.swift.hbs"
          },
          {
            type: "add",
            path: "packages/{{name}}/android/src/main/java/expo/modules/{{camelCase name}}/Expo{{pascalCase name}}Module.kt",
            templateFile:
              "templates/expo-native-module/android/src/main/java/expo/modules/module/ExpoModule.kt.hbs"
          },
          {
            type: "add",
            path: "packages/{{name}}/README.md",
            templateFile: "templates/expo-native-module/README.md.hbs"
          }
        );
      } else if (data.type === "utils") {
        actions.push({
          type: "add",
          path: "packages/{{name}}/index.ts",
          templateFile: "templates/utils/index.ts.hbs"
        });
        actions.push({
          type: "add",
          path: "packages/{{name}}/utils/example.ts",
          templateFile: "templates/utils/util.ts.hbs"
        });
      } else if (data.type === "empty") {
        actions.push({
          type: "add",
          path: "packages/{{name}}/index.ts",
          templateFile: "templates/empty/index.ts.hbs"
        });
      }

      return actions;
    }
  });
};

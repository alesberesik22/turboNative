# @repo/my-module



## Installation

This package is part of the monorepo workspace. Install it in your Expo app:

```bash
pnpm add @repo/my-module
```

## Usage

```typescript
import MyModule from '@repo/my-module';

// Use the module
const message = MyModule.hello();
console.log(message); // "Hello world! 🌎🍎" (iOS) or "Hello world! 🌎🤖" (Android)
```

## Development

### Building

```bash
pnpm build
```

### Testing

```bash
pnpm test
```

## API

### `hello()`

Returns a greeting message.

**Returns:** `string` - A greeting message

## Platform Support

- ✅ iOS
- ✅ Android
- ✅ Web


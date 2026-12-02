# Features

This document describes the features supported by this extension.

## Table of Contents

- [Highlighting](#highlighting)
- [Formatting](#formatting)
- [IntelliSense](#intellisense)
- [Transpile](#transpile)
- [Clean](#clean)
- [Gno:Test](#gno-test)
    * [Test File](#test-file)
    * [Test Function](#test-function)
    * [Test At Cursor](#test-at-cursor)
    * [Test All Packages In Workspace](#test-all-packages-in-workspace)
- [Debugging](#debugging)
- [Mod Init](#mod-init)
- [Transactions and queries](#transactions-and-queries)
- [Local realm preview](#local-realm-preview)
- [Find References](#find-references)
- [Find Implementations](#find-implementations)
- [Go To Symbol](#go-to-symbol)
- [Call Hierarchy](#call-hierarchy)
- [Toggle Between Code and Tests](#toggle-between-code-and-tests)
- [Add Import](#add-import)
- [Rename Symbol](#rename-symbol)
- [Refactor](#refactor)
- [Auto Install Missing Tools](#auto-install-missing-tools)
- [Lint](#lint)

## Highlighting

The default syntax highlighting for gno files is implemented in Visual Studio Code using TextMate grammar, not by this extension.

<div style="text-align: center;"><img src="images/highliting.png" alt="" style="width: 100%"> </div>

## Formatting

Format code and organize imports, either manually or on save.

The extension formats `gno` code, organizes imports, and removes unused imports by default. For different behavior.
- **Organizing imports**
When organizing imports, the imported packages are grouped in the default `gnoimports` style.

<div style="text-align: center;"><img src="images/formated.gif" alt="" style="width: 100%"> </div>

## IntelliSense   

- **Code completion**: Suggestions appear as you type.
- **Signature help**: Displays function parameters as you type.
- **Quick info**: Shows documentation when hovering over symbols.

<div style="text-align: center;"><img src="images/Intellisense.gif" alt="" style="width: 100%"> </div>

## Transpile

Supports compiling or transpiling Gno code into executable formats, enabling easier deployment or testing.

## Clean

Removes unnecessary or temporary files generated during development. This helps to maintain a tidy workspace.

## Gno Test

Run package tests, individual tests, and filetests from the Testing sidebar. A filetest also has an **update golden** lens to refresh its expected output.

### Test Package

Runs all unit tests in a specified Gno package to verify the functionality of the entire module.

### Test File

Executes all tests within a specific `gno` test 

#### Test Function 

Test a specific function

<div style="text-align: center;"><img src="images/test-function.gif" alt="" style="width: 100%"> </div>

#### Test At Cursor 

Executes the test case where the cursor is currently placed in the code editor.

## Debugging

Debug a Gno package with breakpoints, stepping, the call stack, local variables, and expression evaluation (watch, hover, debug console). The extension drives the interactive debugger of `gno run -debug-addr`.

Press `F5` in a `.gno` file to debug its package, or add a `gno` configuration to `launch.json`:

```json
{
  "type": "gno",
  "request": "launch",
  "name": "Debug Gno package",
  "program": "${fileDirname}",
  "expr": "Render(\"\")"
}
```

`program` is a file or package directory passed to `gno run`. `expr` is optional and defaults to `main()`.

Limitations of the underlying debugger:
- Breakpoints work in the debugged program and in imported packages of GNOROOT (stdlibs and examples). Other imported packages are not supported.
- The debugger never stops at some statements, such as assignments of constants. Put the breakpoint on a nearby line.
- Breakpoints changed while the program runs take effect at the next stop. There is no pause.
- Expressions are limited to identifiers, selectors, indexes and literals (no calls or operators).
- Locals are found from the source of the current function and values cannot be expanded.

## Transactions and queries

Choose the destination using **Gno: Select Network** in the Command Palette or the network status bar. Use `gnokey` to publish a package, run a script, or call an exported crossing function. The **call** lens prompts for the function arguments and signing key. Disable `gno.makeTx.broadcast` to build a transaction without broadcasting it. Use the realm evaluation and Render query commands to read from the selected network.

## Local realm preview

Use **preview render** above a realm's `Render` function to open its output beside the editor. The extension starts `gnodev` in the realm directory when needed. **preview render path...** accepts a path for the same realm.

## Mod init

Initialize a package with **Gno: Initialize gnomod.toml**. The extension opens the generated module file with TOML highlighting.

## Find References

Find or go to the references of a symbol.

## Find Implementations

Find the concrete types that implement a given interface.

<div style="text-align: center;"><img src="images/find-implementation.gif" alt="Go to implementations for Server" style="width: 100%"> </div>



## [Code Navigation](https://code.visualstudio.com/docs/editor/editingevolved)

### Go to definition

Jump to or peek a symbol's declaration.


## Call Hierarchy

Show all calls from or to a function.

<div style="text-align: center;"><img src="images/call-hierarchy.gif" alt="Show call hierarchy and investigate callers of a function" style="width: 100%"> </div>

## Toggle Between Code And Tests

Quickly toggle between a file and its corresponding test file by using the [`Gno: Toggle Test File`](commands.md#go-toggle-test-file) command.

<div style="text-align: center;"><img src="images/toggle-between-code-and-tests.gif" alt="Toggle between reverse.go and reverse_test.go" style="width: 100%"> </div>

## Add Import

The extension organizes imports automatically and can add missing imports if the package is present in your module cache already. 



### [Rename symbol](https://code.visualstudio.com/docs/editor/refactoring#_rename-symbol)

Rename all occurrences of a symbol in your workspace.

**Note**: For undo after rename to work on Windows, you need to have `diff` tool on your `PATH`.

This feature is not available if you are using  **without** [`gnopls`](https://github.com/gnoverse/gnopls), the Go language server.

<div style="text-align: center;"><img src="images/rename-symbol.gif" alt="Rename an exported variable in gno" style="width: 100%"> </div>


## Refactor

Select the area for refactoring (e.g. variable, function body, etc). Click on the Code Action light bulb icon
that appears in the selected area, or select "Refactoring..." or "Rename Symbol" from the VS Code Context menu.
<div style="text-align: center;"><img src="images/refactor.gif" alt="" style="width: 100%"> </div>


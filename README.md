<div align="center">
  <img src=".github/assets/banner.avif" alt="AxisUI — The new axis of CSS." width="100%" /> 

  <p><strong>The new axis of CSS.</strong></p>
  <p>A modern CSS framework for building responsive, consistent and maintainable web interfaces.</p>
  <p>

<a href="#download"><img src="https://img.shields.io/badge/Download-GitHub%20Releases-%237951E6?style=flat-square&logo=github&logoColor=white" alt="Download AxisUI" /></a>
<a href="#download"><img src="https://img.shields.io/badge/Release-v0.1.0--alpha.5-%237951E6?style=flat-square" alt="Release v0.1.0-alpha.5" /></a>
<a href="#"> <img src="https://img.shields.io/badge/Status-alpha-%237951E6?style=flat-square" alt="Alpha status" /></a>
<a href="#"> <img src="https://img.shields.io/badge/CSS-framework-%237951E6?style=flat-square&logo=css" alt="CSS framework" /></a>
<img src="https://img.shields.io/badge/AxisUI-Static-%237951E6?style=flat-square" alt="Static" />
<img src="https://img.shields.io/badge/AxisUI-Engine%20planned-%237951E6?style=flat-square" alt="Engine planned" />

</p>

  <p>
  <a href="#about-axisui">About</a> &nbsp;·&nbsp; <a href="#two-editions">Editions</a> &nbsp;·&nbsp; <a href="#download">Download</a> &nbsp;·&nbsp; <a href="#getting-started">Getting Started</a></p>
</div>

---

## About AxisUI

**AxisUI** is a CSS framework built around a simple idea: styling should be systematic, predictable and adaptable. It brings reusable styling conventions and responsive utilities together so developers can spend less time repeating CSS declarations and more time building interfaces.

Rather than forcing every project into the same delivery workflow, AxisUI is designed around two complementary editions. Developers can choose a ready-to-use stylesheet or, as the Engine matures, a generation workflow tailored to the needs of their project.

### Core principles

- **Simplicity:** keep styling conventions understandable and reduce repetitive work.
- **Consistency:** establish reusable patterns for spacing, colors, layouts and responsive behavior.
- **Flexibility:** let developers choose how AxisUI fits into their existing workflow.
- **Efficiency:** provide a path toward smaller, usage-driven CSS output without removing the convenience of prebuilt CSS.

AxisUI is intended to work with standard HTML and CSS, without requiring a particular JavaScript framework for its Static edition.

> [!IMPORTANT]
> AxisUI is currently in alpha. Class names, responsive behavior, configuration and distribution details may evolve before a stable release. Pin a specific version when reproducibility matters.

## Two editions

<img src=".github/assets/editions.avif" alt="Static delivers the full stylesheet; Engine aims to generate required styles" width="100%" />

### AxisUI Static

Static is the ready-to-use edition of AxisUI. It provides a precompiled stylesheet that can be downloaded and linked directly to an HTML document. No AxisUI-specific generation step is required.

Static is suitable for learning, prototypes, small websites, experiments and projects where a straightforward setup matters more than minimizing CSS output.

Its main trade-off is that the stylesheet contains the full distributed class set, including classes a particular project may never use. Minification reduces the size of the stylesheet but does not, by itself, remove unused classes. For this reason, Static is **not the recommended default for large-scale projects** where CSS payload and delivery efficiency are important.

Static will remain an option for developers who prefer the simplicity of a prebuilt stylesheet.

### AxisUI Engine

Engine is the planned usage-driven edition of AxisUI. Its intended purpose is to identify the AxisUI styles a project requires and generate an appropriate CSS output instead of distributing the complete class set by default.

The goal is to support larger applications and production workflows where controlling unnecessary CSS is particularly valuable. The exact scanning rules, configuration, integrations and build commands will be published when the implementation is ready.

Engine is a development direction, not a claim that an Engine package is available in the current release.


  <img src=".github/assets/axisui-architecture.avif"
       alt="AxisUI Architecture — Static and Engine"
       width="100%" />

### Which edition should I choose?

| Capability     | AxisUI Static              | AxisUI Engine (planned)                   |
| :------------- | :------------------------- | :---------------------------------------- |
| Delivery       | Precompiled CSS            | Usage-driven CSS generation               |
| Setup          | Link a stylesheet          | Generation/build integration              |
| CSS output     | Full distributed class set | Intended to include required styles       |
| Unused classes | Included                   | Intended to reduce unnecessary output     |
| Best fit       | Small projects, prototypes | Larger applications, production workflows |
| Availability   | Alpha distribution         | Planned                                   |

Both editions are intended to share the same framework philosophy. The illustration is conceptual and does not represent measured file sizes or performance benchmarks.

## Responsive design

AxisUI is designed to support responsive interfaces through reusable layout and styling conventions. Its responsive generation workflow helps keep generated variants consistent with the framework's breakpoint definitions.

<img src=".github/assets/responsive.avif" alt="Responsive layouts across mobile, tablet and desktop screens" width="100%" />

The framework aims to make it easier to adapt layouts and utilities across viewport sizes. Exact breakpoint values, range semantics and supported class names should be taken from the selected release rather than assumed from another CSS framework.

## Download

**Current documented release: `v0.1.0-alpha.5`**

The compiled Static edition is distributed through [GitHub Releases](https://github.com/axisui/axisui/releases). Visit the [v0.1.0-alpha.5 release](https://github.com/axisui/axisui/releases/tag/v0.1.0-alpha.5) and choose the asset that fits your workflow.

| Release asset                    | Description                                                        | Download                                                                                                |
| :------------------------------- | :----------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------ |
| `axisui.css`                     | Readable compiled stylesheet for inspection and development.       | [CSS](https://github.com/axisui/axisui/releases/download/v0.1.0-alpha.5/axisui.css)                     |
| `axisui.min.css`                 | Minified stylesheet for a smaller transfer size.                   | [Minified CSS](https://github.com/axisui/axisui/releases/download/v0.1.0-alpha.5/axisui.min.css)        |
| `axisui-v0.1.0-alpha.5-dist.zip` | Distribution archive for developers who want the packaged release. | [Zip](https://github.com/axisui/axisui/releases/download/v0.1.0-alpha.5/axisui-v0.1.0-alpha.5-dist.zip) |

GitHub also provides **Source code (zip)** and **Source code (tar.gz)** archives. These are useful for inspecting or working with the framework source. For normal Static usage, prefer the compiled release assets listed above.

## Getting started

### 1. Choose a stylesheet

Download `axisui.css` or `axisui.min.css` from the release assets. Alternatively, download and extract the distribution ZIP.

### 2. Add AxisUI to your project

For example, place the downloaded stylesheet in a `css` directory:

```text
my-project/
├── css/
│   └── axisui.min.css
└── index.html
```

### 3. Include the stylesheet

Add the following line inside the HTML document's `<head>`:

```html
<link rel="stylesheet" href="./css/axisui.min.css">
```

Use the actual file path in your project. If you downloaded the readable version, replace `axisui.min.css` with `axisui.css`.

### 4. Start building

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My AxisUI Project</title>
    <link rel="stylesheet" href="./css/axisui.min.css">
</head>
<body>
    <main>
        <h1>Hello, AxisUI.</h1>
        <p>The new axis of CSS.</p>
    </main>
</body>
</html>
```

This example demonstrates stylesheet integration. Use the classes supported by your installed release when styling the page. You can also include your own stylesheet after AxisUI when you need project-specific styles.

## Development

The source repository is intended for contributors and developers who want to work on the framework itself. With Node.js and npm installed, run the following from the repository root:

```bash
npm install
npm run build
```

The previously established test workflow includes a responsive-generation consistency check and Node.js tests. Consult the current `package.json` for the available scripts and build commands. These development dependencies are not required to use a downloaded Static stylesheet.

## Documentation

A dedicated AxisUI documentation website is planned. Until then, this README serves as an introduction, release guide and starting point. Detailed utility references, breakpoint definitions, configuration guides and examples will be organized separately as the project evolves.

The roadmap describes intended direction rather than fixed release dates.

## Contributing

Feedback and contributions are welcome. If you encounter a bug, include the AxisUI version, a minimal reproducible example and the expected behavior when opening an [issue](https://github.com/axisui/axisui/issues). For proposed changes, open a discussion through an issue or submit a focused [pull request](https://github.com/axisui/axisui/pulls) with relevant tests where possible.

## License

See the [LICENSE](./LICENSE) file for licensing information.

---
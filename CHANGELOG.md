---
uid: changelog
---
# Changelog
All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

## [1.0.1] - 2026-12-21

### Added
- Added support for Tuanjie 1.11.0 and Emscripten 3.1.39.

### Changes
- Renamed `233小游戏` as `233乐园`.
- Updated the package identity (`cn.tuanjie.m233`), platform name (`MetaApp233`), and documentation link.
- Updated the default coverview background image for games.
- Clarified that the CDN address controls runtime resource URLs and that developers must upload CDN resources manually.

### Fixed
- Fixed `fileSystemManager` API compatibility, including the `statSync` return format.
- Fixed Build Profile Inspector compilation and editor help-icon package paths.
- Fixed `UnityWebRequest.ResponseHeader` on specific Unity Editor versions.
- Require a CDN address only when the first data package is loaded from CDN.
- Fixed MetaApp233 Build Profile builds with project-relative output paths while preserving portable paths in profile assets (TJMG-10007).
- Report Build Profile export failures as build failures instead of success.

### Removed
- Removed the unused `showMonitorSuggestModal` option.
- Removed automatic-upload controls from the build UI.

## [1.0.0] - 2025-11-14
### Added
 - Added sdk to build unity project for tuanjie m233 platform and upload the built package to minihost server

### This is the first release of *Tuanjie Mini Host Tool*.
 Source code release of the Tuanjie Mini Host Tool package, with no added documentation.

## Unity README

```
1. Use Unity 2022 LTS or 2023 LTS with URP recommended.
2. Set target platform to WebGL.
3. In Player Settings: Resolution -> Default is 960x600 (responsive recommended).
4. Use "Compression Format": Brotli/Gzip for smaller sizes (but configure server to serve .br/.gz).
5. Build and copy the contents of the build folder into web/public/unity-build/
6. In web demo, include an iframe or integrate loader script created by Unity.
```

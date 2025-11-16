export class TopoEditorState {
  constructor(container: HTMLDivElement) {}

  updateSize(width: number, height: number) {
    const aspect = width / height
    this.webglRenderer.setSize(width, height)
    this.camera.aspect = aspect
    this.camera.updateProjectionMatrix()
  }

  dispose() {
    this.webglRenderer.dispose()
    this.domElement?.removeChild(this.webglRenderer.domElement)
    this.domElement = null
  }
}

export class TopoEditorHistory {
  private undoStack = []
  private redoStack = []

  constructor(container: HTMLDivElement) {}

  canUndo() {
    return this.index > 0
  }
  canRedo() {
    return this.index < this.stack.length - 1
  }

  push(command: () => void) {}
  undo() {}
  redo() {}
  clear() {
    this.undoStack = []
    this.redoStack = []
  }
}

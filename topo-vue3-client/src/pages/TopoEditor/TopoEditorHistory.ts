export class TopoEditorHistory {
  private undoStack = []
  private redoStack = []

  constructor(container: HTMLDivElement) {}

  canUndo() {
    return this.undoStack.length > 0
  }
  canRedo() {
    return this.redoStack.length > 0
  }

  push(command: () => void) {}

  undo() {}
  redo() {}

  clear() {
    this.undoStack = []
    this.redoStack = []
  }
}

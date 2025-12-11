import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

export interface MediaPreviewData {
  mediaUrl: string;
}

@Component({
  selector: 'app-media-preview-dialog',
  templateUrl: './media-preview-dialog.component.html',
  styleUrls: ['./media-preview-dialog.component.scss']
})
export class MediaPreviewDialogComponent {
  imageLoaded = false;
  imageError = false;

  constructor(
    public dialogRef: MatDialogRef<MediaPreviewDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: MediaPreviewData
  ) {}

  onImageLoad(): void {
    this.imageLoaded = true;
  }

  onImageError(): void {
    this.imageError = true;
    this.imageLoaded = true;
  }

  close(): void {
    this.dialogRef.close();
  }

  openInNewTab(): void {
    window.open(this.data.mediaUrl, '_blank');
  }
}

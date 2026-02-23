type TSessionUploaded = 'currentSession' | 'previousSession'

type TDSFileUploadFileMetadata = {
  name: string
  uuid: string
  uploaded: TSessionUploaded
}

type TDSFileUploadCurrentSessionFileBase = TDSFileUploadFileMetadata & {
  fileObj: File
  uploaded: Extract<TSessionUploaded, 'currentSession'>
}

export type TDSFileUploadStatus = 'uploading' | 'preview' | 'failed' | 'success'

export type TDSFileUploadFileUploading = TDSFileUploadCurrentSessionFileBase & {
  uploadStatus: Extract<TDSFileUploadStatus, 'uploading'>
  uploadPercent: number
}

export type TDSFileUploadFileFinishedSuccessfully =
  TDSFileUploadCurrentSessionFileBase & {
    uploadStatus: Extract<TDSFileUploadStatus, 'success' | 'preview'>
  }

export type TDSFileUploadFileFinishedFailed = TDSFileUploadCurrentSessionFileBase & {
  errorBadgeLabel?: string
  uploadStatus: Extract<TDSFileUploadStatus, 'failed'>
}

export type TDSFileUploadFileFinished =
  | TDSFileUploadFileFinishedSuccessfully
  | TDSFileUploadFileFinishedFailed

export type TDSFileUploadPreviousSessionFile = TDSFileUploadFileMetadata & {
  url: string
  uploaded: Extract<TSessionUploaded, 'previousSession'>
  uploadStatus: Extract<TDSFileUploadStatus, 'success'>
}

export type TDSFileUploadCurrentSessionFile =
  | TDSFileUploadFileUploading
  | TDSFileUploadFileFinished

export type TDSFileUploadFile =
  | TDSFileUploadCurrentSessionFile
  | TDSFileUploadPreviousSessionFile

export type TAttachmentListPosition = 'first' | 'middle' | 'last' | 'only'

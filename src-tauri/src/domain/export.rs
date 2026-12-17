use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum ExportContainer {
    Mp4,
    Mkv,
    Webm,
    Mov,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum VideoCodec {
    #[serde(rename = "libx264")]
    Libx264,
    #[serde(rename = "libx265")]
    Libx265,
    #[serde(rename = "libvpx-vp9")]
    LibvpxVp9,
}

impl VideoCodec {
    pub fn as_ffmpeg_arg(&self) -> &'static str {
        match self {
            Self::Libx264 => "libx264",
            Self::Libx265 => "libx265",
            Self::LibvpxVp9 => "libvpx-vp9",
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ExportSettings {
    pub output_path: String,
    pub container: ExportContainer,
    pub video_codec: VideoCodec,
    pub width: u32,
    pub height: u32,
    pub fps: u32,
    pub crf: u8,
    pub audio_bitrate_kbps: u32,
}

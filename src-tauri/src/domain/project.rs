use serde::{Deserialize, Serialize};
use uuid::Uuid;

use super::{MediaAsset, TimelineTrack, TrackKind};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ProjectSettings {
    pub width: u32,
    pub height: u32,
    pub fps: u32,
    pub sample_rate: u32,
}

impl Default for ProjectSettings {
    fn default() -> Self {
        Self {
            width: 1920,
            height: 1080,
            fps: 30,
            sample_rate: 48_000,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct EditorProject {
    pub id: String,
    pub name: String,
    pub settings: ProjectSettings,
    pub assets: Vec<MediaAsset>,
    pub tracks: Vec<TimelineTrack>,
}

impl EditorProject {
    pub fn new(name: impl Into<String>) -> Self {
        Self {
            id: Uuid::new_v4().to_string(),
            name: name.into(),
            settings: ProjectSettings::default(),
            assets: Vec::new(),
            tracks: vec![
                TimelineTrack {
                    id: Uuid::new_v4().to_string(),
                    name: "Video 1".to_string(),
                    kind: TrackKind::Video,
                    muted: false,
                    locked: false,
                    clips: Vec::new(),
                },
                TimelineTrack {
                    id: Uuid::new_v4().to_string(),
                    name: "Audio 1".to_string(),
                    kind: TrackKind::Audio,
                    muted: false,
                    locked: false,
                    clips: Vec::new(),
                },
            ],
        }
    }
}

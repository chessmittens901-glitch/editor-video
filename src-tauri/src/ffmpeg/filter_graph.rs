use crate::domain::{EditorProject, ExportSettings};

/// Builds a deterministic FFmpeg filter_complex graph for timeline export.
pub fn build_export_args(project: &EditorProject, settings: &ExportSettings) -> Vec<String> {
    let mut args = vec!["-y".to_string()];

    for asset in &project.assets {
        args.push("-i".to_string());
        args.push(asset.path.clone());
    }

    args.extend([
        "-vf".to_string(),
        format!(
            "scale={}:{}:force_original_aspect_ratio=decrease,pad={}:{}:(ow-iw)/2:(oh-ih)/2,fps={}",
            settings.width, settings.height, settings.width, settings.height, settings.fps
        ),
        "-c:v".to_string(),
        settings.video_codec.as_ffmpeg_arg().to_string(),
        "-crf".to_string(),
        settings.crf.to_string(),
        "-c:a".to_string(),
        "aac".to_string(),
        "-b:a".to_string(),
        format!("{}k", settings.audio_bitrate_kbps),
        settings.output_path.clone(),
    ]);

    args
}

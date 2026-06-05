use tauri::{
    Manager, Runtime,
    menu::{Menu, MenuItem},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
};
use tauri_plugin_global_shortcut::{Code, GlobalShortcutExt, Modifiers, Shortcut, ShortcutState};
use sysinfo::{ProcessesToUpdate, System};

#[tauri::command]
fn set_always_on_top<R: Runtime>(window: tauri::Window<R>, on_top: bool) {
    let _ = window.set_always_on_top(on_top);
}

#[tauri::command]
fn start_window_drag<R: Runtime>(window: tauri::Window<R>) {
    let _ = window.start_dragging();
}

#[tauri::command]
fn set_cursor_passthrough<R: Runtime>(window: tauri::Window<R>, passthrough: bool) {
    let _ = window.set_ignore_cursor_events(passthrough);
}

#[tauri::command]
fn is_game_running() -> bool {
    let mut sys = System::new();
    sys.refresh_processes(ProcessesToUpdate::All);
    sys.processes().values().any(|p| {
        p.name().to_string_lossy().eq_ignore_ascii_case("D2R.exe")
    })
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_http::init())
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .setup(|app| {

            // Resize window to fill the current monitor, make it click-through,
            // then reveal it. (window starts hidden in tauri.conf.json to avoid a size-flicker)
            // Click-through lets the user play D2R normally while the HUD is visible.
            // Global hotkeys are OS-level and still fire regardless of click-through state.
            if let Some(window) = app.get_webview_window("main") {
                if let Ok(Some(monitor)) = window.current_monitor() {
                    let s = monitor.size();
                    let p = monitor.position();
                    let _ = window.set_size(tauri::PhysicalSize::new(s.width, s.height));
                    let _ = window.set_position(tauri::PhysicalPosition::new(p.x, p.y));
                }
                let _ = window.set_ignore_cursor_events(true);
                let _ = window.show();
            }

            // Global hotkey: Ctrl+Shift+C — toggle Horadric HUD overlay visibility
            let toggle_shortcut = Shortcut::new(
                Some(Modifiers::CONTROL | Modifiers::SHIFT),
                Code::KeyC,
            );

            app.global_shortcut().on_shortcut(toggle_shortcut, move |_app, _shortcut, event| {
                if event.state == ShortcutState::Pressed {
                    if let Some(window) = _app.get_webview_window("main") {
                        if window.is_visible().unwrap_or(false) {
                            let _ = window.hide();
                        } else {
                            let _ = window.show();
                            let _ = window.set_focus();
                        }
                    }
                }
            })?;

            // System tray
            let quit = MenuItem::with_id(app, "quit", "Quit Horadric HUD", true, None::<&str>)?;
            let show = MenuItem::with_id(app, "show", "Show / Hide (Ctrl+Shift+C)", true, None::<&str>)?;
            let menu = Menu::with_items(app, &[&show, &quit])?;

            TrayIconBuilder::new()
                .menu(&menu)
                .tooltip("Horadric HUD")
                .on_menu_event(move |app, event| match event.id.as_ref() {
                    "quit" => app.exit(0),
                    "show" => {
                        if let Some(window) = app.get_webview_window("main") {
                            if window.is_visible().unwrap_or(false) {
                                let _ = window.hide();
                            } else {
                                let _ = window.show();
                                let _ = window.set_focus();
                            }
                        }
                    }
                    _ => {}
                })
                .on_tray_icon_event(|tray, event| {
                    if let TrayIconEvent::Click {
                        button: MouseButton::Left,
                        button_state: MouseButtonState::Up,
                        ..
                    } = event
                    {
                        if let Some(window) = tray.app_handle().get_webview_window("main") {
                            if window.is_visible().unwrap_or(false) {
                                let _ = window.hide();
                            } else {
                                let _ = window.show();
                                let _ = window.set_focus();
                            }
                        }
                    }
                })
                .build(app)?;

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![set_always_on_top, start_window_drag, is_game_running, set_cursor_passthrough])
        .run(tauri::generate_context!())
        .expect("error while running Horadric HUD");
}

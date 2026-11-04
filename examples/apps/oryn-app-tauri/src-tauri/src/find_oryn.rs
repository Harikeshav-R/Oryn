use log::{debug, error};
use std::path::PathBuf;
use which::which;

#[cfg(windows)]
use std::os::windows::process::CommandExt;

#[cfg(not(windows))]
const EXECUTABLE_NAME: &str = "oryn";

#[cfg(windows)]
const EXECUTABLE_NAME: &str = "oryn.exe";

#[cfg(windows)]
const CREATE_NO_WINDOW: u32 = 0x08000000;

pub fn find_oryn_path() -> Option<PathBuf> {
    debug!("Starting search for oryn executable");

    // Check if `ffmpeg` is in the PATH environment variable
    if let Ok(path) = which(EXECUTABLE_NAME) {
        debug!("Found oryn in PATH: {:?}", path);
        return Some(path);
    }
    debug!("oryn not found in PATH");

    // Check in current working directory
    if let Ok(cwd) = std::env::current_dir() {
        debug!("Current working directory: {:?}", cwd);
        let oryn_in_cwd = cwd.join(EXECUTABLE_NAME);
        if oryn_in_cwd.is_file() && oryn_in_cwd.exists() {
            debug!(
                "Found oryn in current working directory: {:?}",
                oryn_in_cwd
            );
            return Some(oryn_in_cwd);
        }
        debug!("oryn not found in current working directory");
    }

    // Check in the same folder as the executable
    if let Ok(exe_path) = std::env::current_exe() {
        if let Some(exe_folder) = exe_path.parent() {
            debug!("Executable folder: {:?}", exe_folder);
            let oryn_in_exe_folder = exe_folder.join(EXECUTABLE_NAME);
            if oryn_in_exe_folder.exists() {
                debug!(
                    "Found oryn in executable folder: {:?}",
                    oryn_in_exe_folder
                );
                return Some(oryn_in_exe_folder);
            }
            debug!("oryn not found in executable folder");

            // Platform-specific checks
            #[cfg(target_os = "macos")]
            {
                let resources_folder = exe_folder.join("../Resources");
                debug!("Resources folder: {:?}", resources_folder);
                let oryn_in_resources = resources_folder.join(EXECUTABLE_NAME);
                if oryn_in_resources.exists() {
                    debug!(
                        "Found oryn in Resources folder: {:?}",
                        oryn_in_resources
                    );
                    return Some(oryn_in_resources);
                }
                debug!("oryn not found in Resources folder");
            }

            #[cfg(target_os = "linux")]
            {
                let lib_folder = exe_folder.join("lib");
                debug!("Lib folder: {:?}", lib_folder);
                let oryn_in_lib = lib_folder.join(EXECUTABLE_NAME);
                if oryn_in_lib.exists() {
                    debug!("Found oryn in lib folder: {:?}", oryn_in_lib);
                    return Some(oryn_in_lib);
                }
                debug!("oryn not found in lib folder");
            }
        }
    }

    // check in $HOME/.local/bin
    let home = dirs::home_dir().unwrap();
    let oryn_in_home = PathBuf::from(home).join(".local/bin").join(EXECUTABLE_NAME);
    if oryn_in_home.exists() {
        debug!(
            "Found oryn in $HOME/.local/bin: {:?}",
            oryn_in_home
        );
        return Some(oryn_in_home);
    }

    error!("oryn not found");
    None // Return None if oryn is not found
}

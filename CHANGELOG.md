# Changelog

## 0.10.0 (2026-11-28)
- Bone guide while drawing: a faint skeleton shows where each bone sits, and the part you are drawing is highlighted (Draw options, Show bones while drawing)
- Body leans from the feet when you move sideways, with the feet staying planted (Behaviours)
- Finger bones: in Rig, press + Add bones, then press and drag from knuckle to fingertip for each finger. Small bones only bend their own finger
- Pose library: save whole body, hand or selected part poses. Tap one in Animate to key it, or hold it live in Perform (Shift+1 to 9)
- Mirror the rig: copy joint moves and extra bones from one side to the other

## 0.9.0 (2026-11-28)
- Feet stay planted in Perform while the body moves (Behaviours, Feet stay planted). Camera control of the legs is now off by default
- Body tracking loads a second way if the first fails, draws the skeleton it sees over the camera picture, and says whether it can see your arms
- Right-click a bone in Rig and choose Add a joint here to split it in two
- Mouth shapes window: live mouth shape, tweak each shape, add new ones from presets (Uh, M B P, F V, S, L, D T N, Oh, W, R, Th), choose which sound shows each, and set in-betweens

## 0.8.0 (2026-11-28)
- Undo and redo now cover timeline keys and rig changes
- Right-click the timeline (press and hold on iPad) to delete, copy, paste, tween or ease keys, insert or remove frames, or clear a row
- A label shows which joint you are pointing at or dragging, and its row lights up in the Rig list
- Handles are colour-coded: body joints (teal), eyes, brows and hair (gold), mouth and jaw (pink), extra bones (purple)
- Joints you move in Rig stay moved and the rig updates from there, with Update rig and Reset joints buttons

## 0.7.0 (2026-11-28)
- Webcam body tracking: your arms and legs move the puppet's, and leaning tilts its body. Works on your own site; the camera is blocked inside Claude
- Right-click the stage in Rig (press and hold on iPad), or use + Add bone, to add a bone anywhere
- Extra bones bend the drawing or photo around them, can swing in Perform, and get their own rows in Animate

## 0.6.0 (2026-11-28)
- File, Edit, View and Help menus
- Saved projects in the app: New, Open (with pictures), Save, Save as, Rename
- Asks before throwing away unsaved changes; the project name shows in the top bar with a dot when there are unsaved changes
- Ctrl+S, Ctrl+Shift+S and Ctrl+O shortcuts
- Keyboard shortcuts, What's new and About in the Help menu
- The bull example was removed; the demo character opens instead

## 0.5.1 (2026-11-28)
- Renamed from Puppet Studio to Puppetwerx. Saved projects and project files carry over.

## 0.5.0 (2026-11-28)
- Multi-view photo puppets: front, 3/4, side, back 3/4 and back, each cut out and rigged on its own
- Mirror a view to make the missing side
- Head turn, Turn around (7) and Spin (8) switch between views with a short blend
- View row in Animate to choose the angle on each key
- Per-view limb hiding and alignment against the Front view
- Bull example puppet, opened the first time and under Project > Open the bull puppet
- Fixed: photo puppets were not restored after a refresh
- Version number in the top bar

## 0.4.0
- Jaw opens for lip sync on photo puppets, with a mouth behind it
- Eyelids blink on photo puppets
- Animate tab: timeline, keys, tweens, ease, onion skin, video export
- Every part is a symbol with its own frames (Loop, Play once, Single frame)
- Auto lip-sync from a soundtrack, and recorded takes can be turned into keys

## 0.3.0
- Photo tab: loop, auto cut out, Keep, Remove and Magic erase
- Joints found automatically from the cutout
- Soft bend deformation for drawn and photo puppets

## 0.2.0
- Performance recording, playback and video export
- Lip sync from audio files and the microphone, camera face tracking

## 0.1.0
- Drawing tools, part layers, auto-rig with IK, Perform mode and triggers

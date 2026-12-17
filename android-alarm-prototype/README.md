# Native Android alarm experiment

This is source-only prototype work, separate from production. It is not yet a compiled or installable app, or connected to the existing Cook Along. The current browser version remains unchanged.

## Independent reminders
Each existing web timer ID (including action suffixes and stir/turn reminders) maps to a distinct PendingIntent data URI, so two timers with identical deadlines can coexist. Schedule replaces one ID; cancel targets one ID; a generation token rejects a stale delivery. No network is required by this scheduler.

## Integration requirements
- Wrap the existing static web app with an Android host (e.g. Capacitor); expose a restricted, typed native bridge for schedule, cancel and readiness.
- Declare SCHEDULE_EXACT_ALARM and POST_NOTIFICATIONS, register CookingAlarmReceiver as non-exported, and request exact-alarm access and notification permission with an explicit explanation. Do not declare USE_EXACT_ALARM without a confirmed policy basis. Check channel status and alarm volume; report failures visibly. Alarm-clock scheduling exposes the upcoming alarm to Android.
- Keep existing recipe timers and deadlines; reconcile the native state across app resume. Prevent duplicate web/native sound, including after extension or cancellation. Cancel dependent stir/turn alarms when the parent stops. Handle storage and permission revocation, reboot, and clock changes explicitly.
- Add native sustained alarm playback with an independently managed due-reminder queue and explicit acknowledge controls; this prototype only posts an audible notification, which Android or user settings may suppress or group. Preserve sound while another reminder is acknowledged. Do not claim guaranteed delivery under force-stop, reboot, muted settings or manufacturer restrictions.
- Add build configuration, compile and run automated tests; validate distribution eligibility and actual Android devices before deployment.

## Acceptance tests (not yet run)
1. Start independent 1-, 2- and 3-minute timers with the screen off, app backgrounded and offline. All three should alert, with their own labels.
2. Start two at the same instant and verify neither is lost; acknowledge one while the other remains due.
3. Extend one timer while leaving another unchanged; stop only one of three.
4. Cancel a main timer with linked stir/turn reminders without affecting a different meal.
5. Test close/reopen, process eviction, Doze, battery saver, notification denial, exact alarm denial and revocation, and volume settings. Record requested vs actual arrival time, and distinguish visible notification from audible alert.
6. Repeat on Samsung hardware and at least one other Android device. Verify the current browser build separately.

Official references: https://developer.android.com/develop/background-work/services/alarms and https://developer.android.com/reference/android/app/AlarmManager .

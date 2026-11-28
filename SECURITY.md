# Classroom operation and privacy

- The server listens on loopback by default. `--lan` is for a trusted local network. The built-in host is intended for supervised classroom use.
- The live room is optional. In solo play the game sends no choices to the presenter. A live room sends only a random session ID, choice IDs, decision times and the reported ending to the same origin. The presenter sees generated aliases. Character names remain on the device.
- Classroom room data is held in memory and expires after three hours or when the process exits. The QR does not include the presenter's key. The key is generated at startup for each room and remains in the presenter session.
- The distribution includes no service credentials, personal endpoints, prior results, feedback queues, analytics or shared relay configuration.
- If you find a security issue, use GitHub's private vulnerability reporting if enabled. Use test data and omit any credentials or real room identifiers.

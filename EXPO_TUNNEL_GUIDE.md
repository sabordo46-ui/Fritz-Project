# Expo Start --tunnel Flag Guide

## Overview
The `--tunnel` flag is a powerful option for the `expo start` command that helps resolve connection issues when developing React Native apps with Expo, particularly when working across different networks or when experiencing connection problems even with correct IP configurations.

## What It Does
When you run `expo start --tunnel`, Expo creates a secure tunnel to your local development server using [Ngrok](https://ngrok.com/). This means:

1. Your development server becomes accessible via a public HTTPS URL
2. You can access your app from any device, regardless of network
3. It bypasses common network issues like firewalls or router configurations

## When to Use --tunnel

Use the `--tunnel` flag when:
- You're experiencing connection issues even with correct IP configurations
- You need to test on devices outside your local network
- You're having trouble with LAN connections
- You're behind a strict firewall or network configuration
- The QR code from `expo start` isn't working as expected

## How to Use

```bash
expo start --tunnel
```

Or with npm/yarn:

```bash
npm start -- --tunnel
# or
yarn start --tunnel
```

## Benefits

1. **Reliable Connection**: Works even when IP-based connections fail
2. **Easy Sharing**: Share your development build with others easily
3. **Secure**: Uses HTTPS for all connections
4. **No Network Configuration**: Works without changing router or firewall settings

## Troubleshooting

If you encounter issues with the tunnel:
1. Ensure you have a stable internet connection
2. Make sure Ngrok is properly authenticated (Expo handles this automatically)
3. Check for any network restrictions that might block tunnel connections
4. Try restarting the development server if the tunnel becomes unresponsive

## Alternatives

If the tunnel is slow or you prefer not to use it, consider:
- Using `--lan` for local network access
- Using `--localhost` for development on the same machine
- Configuring your network to allow direct connections

## Note

Using the tunnel requires an internet connection as it creates a public URL for your development server. For sensitive projects, ensure you're not exposing any private data through the tunnel.

<?php

/**
 * Backoffice financial thresholds (section 18, section 4).
 * The owner can change these in /admin/settings.
 */
return [
    'min_margin'        => (int) env('BO_MIN_MARGIN', 20),
    'max_overdue_rate'  => (int) env('BO_MAX_OVERDUE_RATE', 40),
    'min_cash_cover'    => (int) env('BO_MIN_CASH_COVER', 30),
    'currency'          => 'XAF',
    'currency_symbol'   => 'FCFA',
    'locale'            => 'fr',
];
